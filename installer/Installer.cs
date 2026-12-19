using System;
using System.Diagnostics;
using System.Globalization;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Threading;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Controls.Primitives;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Effects;
using System.Windows.Media.Imaging;
using System.Windows.Threading;
using Microsoft.Win32;
using WinForms = System.Windows.Forms;

namespace CinderDeckSetup
{
    public class InstallerProgram
    {
        public const string APP_NAME = "Cinder Deck";
        public const string APP_VERSION = "4.0.1";
        public const string MAGIC = "CDZIP001";

        [STAThread]
        public static int Main(string[] args)
        {
            string previewDir = null;
            string testExtractDir = null;
            for (int i = 0; i < args.Length; i++)
            {
                string a = args[i] ?? "";
                if (a.StartsWith("--preview=", StringComparison.OrdinalIgnoreCase))
                    previewDir = a.Substring("--preview=".Length).Trim('"');
                else if (a.StartsWith("--test-extract=", StringComparison.OrdinalIgnoreCase))
                    testExtractDir = a.Substring("--test-extract=".Length).Trim('"');
            }

            if (!string.IsNullOrEmpty(testExtractDir))
            {
                try
                {
                    int extracted = ExtractEmbeddedPayload(testExtractDir, null);
                    Console.WriteLine("TEST_EXTRACT_OK files=" + extracted);
                    return extracted > 0 ? 0 : 1;
                }
                catch (Exception ex)
                {
                    Console.Error.WriteLine("TEST_EXTRACT_ERR " + ex.ToString());
                    return 2;
                }
            }

            Application app = new Application();
            app.ShutdownMode = ShutdownMode.OnMainWindowClose;
            InstallerWindow win = new InstallerWindow(previewDir);
            app.MainWindow = win;
            win.Show();
            app.Run();
            return 0;
        }

        public static bool LocatePayload(string exePath, out long offset, out long length)
        {
            offset = 0;
            length = 0;
            using (FileStream fs = new FileStream(exePath, FileMode.Open, FileAccess.Read, FileShare.Read))
            {
                if (fs.Length < 24) return false;
                fs.Seek(-24, SeekOrigin.End);
                byte[] buf = new byte[24];
                int read = fs.Read(buf, 0, 24);
                if (read != 24) return false;
                string tag = Encoding.ASCII.GetString(buf, 16, 8);
                if (tag != MAGIC) return false;
                offset = BitConverter.ToInt64(buf, 0);
                length = BitConverter.ToInt64(buf, 8);
                return offset > 0 && length > 0 && (offset + length + 24) <= fs.Length;
            }
        }

        public static int ExtractEmbeddedPayload(string destDir, Action<int, int, string> onProgress)
        {
            string selfExe = Assembly.GetExecutingAssembly().Location;
            long offset;
            long length;
            if (!LocatePayload(selfExe, out offset, out length))
                throw new InvalidDataException("Pacote de instalação interno não encontrado ou corrompido.");

            Directory.CreateDirectory(destDir);
            string fullRoot = Path.GetFullPath(destDir);
            if (!fullRoot.EndsWith(Path.DirectorySeparatorChar.ToString()))
                fullRoot += Path.DirectorySeparatorChar.ToString();

            int count = 0;
            using (FileStream fs = new FileStream(selfExe, FileMode.Open, FileAccess.Read, FileShare.Read))
            using (SubStream sub = new SubStream(fs, offset, length))
            using (ZipArchive zip = new ZipArchive(sub, ZipArchiveMode.Read))
            {
                int total = 0;
                for (int i = 0; i < zip.Entries.Count; i++)
                {
                    if (!string.IsNullOrEmpty(zip.Entries[i].Name)) total++;
                }
                if (total < 1) total = 1;

                int lastTick = Environment.TickCount;
                for (int i = 0; i < zip.Entries.Count; i++)
                {
                    ZipArchiveEntry entry = zip.Entries[i];
                    string rel = (entry.FullName ?? "").Replace('/', Path.DirectorySeparatorChar).TrimStart(Path.DirectorySeparatorChar);
                    if (string.IsNullOrEmpty(rel)) continue;

                    string targetPath = Path.GetFullPath(Path.Combine(fullRoot, rel));
                    if (!targetPath.StartsWith(fullRoot, StringComparison.OrdinalIgnoreCase))
                        throw new InvalidOperationException("Caminho inválido no pacote: " + entry.FullName);

                    if (string.IsNullOrEmpty(entry.Name))
                    {
                        Directory.CreateDirectory(targetPath);
                        continue;
                    }

                    string parent = Path.GetDirectoryName(targetPath);
                    if (!string.IsNullOrEmpty(parent)) Directory.CreateDirectory(parent);

                    using (Stream entryStream = entry.Open())
                    using (FileStream outStream = new FileStream(targetPath, FileMode.Create, FileAccess.Write, FileShare.None))
                    {
                        entryStream.CopyTo(outStream);
                    }

                    count++;
                    int now = Environment.TickCount;
                    if (onProgress != null && (count == total || count == 1 || unchecked(now - lastTick) >= 40))
                    {
                        lastTick = now;
                        onProgress(count, total, rel);
                    }
                }
            }
            return count;
        }

        public static void KillRunningApp()
        {
            try
            {
                Process[] procs = Process.GetProcessesByName(APP_NAME);
                for (int i = 0; i < procs.Length; i++)
                {
                    Process p = procs[i];
                    try
                    {
                        if (!p.HasExited)
                        {
                            p.CloseMainWindow();
                            if (!p.WaitForExit(1800))
                            {
                                p.Kill();
                                p.WaitForExit(2000);
                            }
                        }
                    }
                    catch { }
                    finally { try { p.Dispose(); } catch { } }
                }
            }
            catch { }
        }

        [DllImport("shell32.dll", CharSet = CharSet.Auto, SetLastError = true)]
        public static extern void SHChangeNotify(uint wEventId, uint uFlags, IntPtr dwItem1, IntPtr dwItem2);

        public static string PrepareVersionedIcon(string targetDir, string fallbackExe)
        {
            string fallback = fallbackExe + ",0";
            try
            {
                string srcIco = Path.Combine(targetDir, "resources", "app", "desktop", "icon.ico");
                if (!File.Exists(srcIco)) return fallback;

                byte[] bytes = File.ReadAllBytes(srcIco);
                string hash = "400";
                using (SHA256 sha = SHA256.Create())
                {
                    byte[] digest = sha.ComputeHash(bytes);
                    hash = BitConverter.ToString(digest).Replace("-", "").ToLowerInvariant().Substring(0, 8);
                }

                string destName = "cinder-icon-" + hash + ".ico";
                string destPath = Path.Combine(targetDir, destName);

                try
                {
                    string[] oldIcos = Directory.GetFiles(targetDir, "cinder-icon-*.ico");
                    for (int i = 0; i < oldIcos.Length; i++)
                    {
                        if (!oldIcos[i].Equals(destPath, StringComparison.OrdinalIgnoreCase))
                        {
                            try { File.Delete(oldIcos[i]); } catch { }
                        }
                    }
                }
                catch { }

                File.Copy(srcIco, destPath, true);
                return destPath + ",0";
            }
            catch
            {
                return fallback;
            }
        }

        public static void RefreshShellIcons()
        {
            try { SHChangeNotify(0x08000000, 0x0000, IntPtr.Zero, IntPtr.Zero); } catch { }
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo("ie4uinit.exe", "-show");
                psi.CreateNoWindow = true;
                psi.UseShellExecute = false;
                psi.WindowStyle = ProcessWindowStyle.Hidden;
                Process.Start(psi);
            }
            catch { }
        }

        public static void UpdatePinnedTaskbarIcons(string mainExe, string iconLocation)
        {
            try
            {
                string tbDir = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
                    @"Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar"
                );
                if (!Directory.Exists(tbDir)) return;
                string[] lnks = Directory.GetFiles(tbDir, "*.lnk");
                if (lnks.Length == 0) return;
                Type shellType = Type.GetTypeFromProgID("WScript.Shell");
                object shellObj = Activator.CreateInstance(shellType);
                for (int i = 0; i < lnks.Length; i++)
                {
                    try
                    {
                        object sc = shellType.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shellObj, new object[] { lnks[i] });
                        Type scType = sc.GetType();
                        string tgt = Convert.ToString(scType.InvokeMember("TargetPath", BindingFlags.GetProperty, null, sc, null)) ?? "";
                        if (tgt.Equals(mainExe, StringComparison.OrdinalIgnoreCase) || tgt.EndsWith("\\Cinder Deck.exe", StringComparison.OrdinalIgnoreCase))
                        {
                            scType.InvokeMember("IconLocation", BindingFlags.SetProperty, null, sc, new object[] { iconLocation });
                            scType.InvokeMember("Save", BindingFlags.InvokeMethod, null, sc, null);
                        }
                    }
                    catch { }
                }
            }
            catch { }
        }

        public static void CreateShortcut(string shortcutPath, string targetExe, string workingDir, string iconLocation, string description)
        {
            string dir = Path.GetDirectoryName(shortcutPath);
            if (!string.IsNullOrEmpty(dir)) Directory.CreateDirectory(dir);
            Type shellType = Type.GetTypeFromProgID("WScript.Shell");
            object shellObj = Activator.CreateInstance(shellType);
            object sc = shellType.InvokeMember("CreateShortcut", BindingFlags.InvokeMethod, null, shellObj, new object[] { shortcutPath });
            Type scType = sc.GetType();
            scType.InvokeMember("TargetPath", BindingFlags.SetProperty, null, sc, new object[] { targetExe });
            scType.InvokeMember("WorkingDirectory", BindingFlags.SetProperty, null, sc, new object[] { workingDir });
            scType.InvokeMember("IconLocation", BindingFlags.SetProperty, null, sc, new object[] { iconLocation });
            scType.InvokeMember("Description", BindingFlags.SetProperty, null, sc, new object[] { description });
            scType.InvokeMember("Save", BindingFlags.InvokeMethod, null, sc, null);
        }

        public static void RegisterUninstallEntry(string installDir, string exePath, string uninstExe, string displayIcon)
        {
            RegistryView[] views = new RegistryView[] { RegistryView.Registry64, RegistryView.Registry32 };
            for (int v = 0; v < views.Length; v++)
            {
                CleanLegacyKeys(RegistryHive.LocalMachine, views[v]);
                CleanLegacyKeys(RegistryHive.CurrentUser, views[v]);
            }

            long sizeKB = 295000;
            try
            {
                long bytes = 0;
                string[] files = Directory.GetFiles(installDir, "*", SearchOption.AllDirectories);
                for (int i = 0; i < files.Length; i++)
                {
                    try { bytes += new FileInfo(files[i]).Length; } catch { }
                }
                if (bytes > 0) sizeKB = bytes / 1024L;
            }
            catch { }

            using (RegistryKey baseKey = RegistryKey.OpenBaseKey(RegistryHive.LocalMachine, RegistryView.Registry64))
            using (RegistryKey key = baseKey.CreateSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\CinderDeck"))
            {
                if (key == null) return;
                key.SetValue("DisplayName", APP_NAME + " " + APP_VERSION, RegistryValueKind.String);
                key.SetValue("DisplayVersion", APP_VERSION, RegistryValueKind.String);
                key.SetValue("Publisher", "Cinder Deck", RegistryValueKind.String);
                key.SetValue("InstallLocation", installDir, RegistryValueKind.String);
                key.SetValue("DisplayIcon", string.IsNullOrEmpty(displayIcon) ? (exePath + ",0") : displayIcon, RegistryValueKind.String);
                key.SetValue("UninstallString", "\"" + uninstExe + "\"", RegistryValueKind.String);
                key.SetValue("QuietUninstallString", "\"" + uninstExe + "\" --silent", RegistryValueKind.String);
                key.SetValue("EstimatedSize", (int)Math.Min(int.MaxValue, sizeKB), RegistryValueKind.DWord);
                key.SetValue("NoModify", 1, RegistryValueKind.DWord);
                key.SetValue("NoRepair", 1, RegistryValueKind.DWord);
            }
        }

        private static void CleanLegacyKeys(RegistryHive hive, RegistryView view)
        {
            try
            {
                using (RegistryKey baseKey = RegistryKey.OpenBaseKey(hive, view))
                using (RegistryKey uninst = baseKey.OpenSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall", true))
                {
                    if (uninst == null) return;
                    string[] names = uninst.GetSubKeyNames();
                    for (int i = 0; i < names.Length; i++)
                    {
                        string sub = names[i];
                        bool remove = false;
                        if (sub.Equals("CinderDeck", StringComparison.OrdinalIgnoreCase)) remove = true;
                        else
                        {
                            try
                            {
                                using (RegistryKey sk = uninst.OpenSubKey(sub, false))
                                {
                                    if (sk != null)
                                    {
                                        object dn = sk.GetValue("DisplayName");
                                        if (dn != null && dn.ToString().StartsWith(APP_NAME, StringComparison.OrdinalIgnoreCase))
                                            remove = true;
                                    }
                                }
                            }
                            catch { }
                        }
                        if (remove)
                        {
                            try { uninst.DeleteSubKeyTree(sub, false); } catch { }
                        }
                    }
                }
            }
            catch { }
        }
    }

    public class SubStream : Stream
    {
        private readonly Stream _inner;
        private readonly long _offset;
        private readonly long _length;
        private long _pos;

        public SubStream(Stream inner, long offset, long length)
        {
            _inner = inner;
            _offset = offset;
            _length = length;
            _pos = 0;
            _inner.Seek(_offset, SeekOrigin.Begin);
        }

        public override bool CanRead { get { return true; } }
        public override bool CanSeek { get { return true; } }
        public override bool CanWrite { get { return false; } }
        public override long Length { get { return _length; } }
        public override long Position
        {
            get { return _pos; }
            set { Seek(value, SeekOrigin.Begin); }
        }

        public override int Read(byte[] buffer, int offset, int count)
        {
            long rem = _length - _pos;
            if (rem <= 0) return 0;
            if (count > rem) count = (int)rem;
            if (_inner.Position != _offset + _pos) _inner.Seek(_offset + _pos, SeekOrigin.Begin);
            int n = _inner.Read(buffer, offset, count);
            _pos += n;
            return n;
        }

        public override long Seek(long offset, SeekOrigin origin)
        {
            long target = _pos;
            if (origin == SeekOrigin.Begin) target = offset;
            else if (origin == SeekOrigin.Current) target = _pos + offset;
            else if (origin == SeekOrigin.End) target = _length + offset;
            if (target < 0) target = 0;
            if (target > _length) target = _length;
            _pos = target;
            _inner.Seek(_offset + _pos, SeekOrigin.Begin);
            return _pos;
        }

        public override void Flush() { }
        public override void SetLength(long value) { throw new NotSupportedException(); }
        public override void Write(byte[] buffer, int offset, int count) { throw new NotSupportedException(); }
    }

    public class InstallerWindow : Window
    {
        private readonly string _previewDir;
        private Border _rootBorder;
        private Grid _clippedContent;

        // Setup controls
        private Grid _viewSetup;
        private TextBox _txtPath;
        private TextBlock _lblSpace;
        private TextBlock _lblModeNote;
        private CheckBox _chkDesktop;
        private CheckBox _chkStartMenu;
        private CheckBox _chkLaunch;
        private Button _btnCancel;
        private Button _btnInstall;

        // Progress controls
        private Grid _viewProgress;
        private TextBlock _lblPhase;
        private TextBlock _lblPct;
        private Grid _progTrack;
        private Border _progFill;
        private TextBlock _lblFile;
        private TextBlock _lblCount;

        // Done controls
        private Grid _viewDone;
        private TextBlock _lblDoneTitle;
        private TextBlock _lblDoneDetails;
        private Button _btnDoneClose;
        private Button _btnLaunch;

        // Top controls
        private Button _btnMin;
        private Button _btnClose;

        private string _installedExe;
        private bool _isUpgradeMode;

        private static Color HexColor(string hex) { return (Color)ColorConverter.ConvertFromString(hex); }
        private static SolidColorBrush HexBrush(string hex)
        {
            SolidColorBrush b = new SolidColorBrush(HexColor(hex));
            b.Freeze();
            return b;
        }

        public InstallerWindow(string previewDir)
        {
            _previewDir = previewDir;

            Title = "Instalar " + InstallerProgram.APP_NAME + " " + InstallerProgram.APP_VERSION;
            Width = 760;
            Height = 520;
            WindowStyle = WindowStyle.None;
            AllowsTransparency = true;
            Background = Brushes.Transparent;
            ResizeMode = ResizeMode.CanMinimize;
            FontFamily = new FontFamily("Segoe UI");
            UseLayoutRounding = true;
            TextOptions.SetTextFormattingMode(this, TextFormattingMode.Display);

            if (!string.IsNullOrEmpty(_previewDir))
            {
                ShowInTaskbar = false;
                WindowStartupLocation = WindowStartupLocation.Manual;
                Left = -20000;
                Top = -20000;
            }
            else
            {
                WindowStartupLocation = WindowStartupLocation.CenterScreen;
            }

            BuildUI();
            Loaded += OnWindowLoaded;
        }

        private BitmapImage LoadEmbeddedPng(string name)
        {
            try
            {
                using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream(name))
                {
                    if (s == null) return null;
                    BitmapImage bmp = new BitmapImage();
                    bmp.BeginInit();
                    bmp.CacheOption = BitmapCacheOption.OnLoad;
                    bmp.StreamSource = s;
                    bmp.EndInit();
                    bmp.Freeze();
                    return bmp;
                }
            }
            catch { return null; }
        }

        private void BuildUI()
        {
            _rootBorder = new Border();
            _rootBorder.Background = HexBrush("#080707");
            _rootBorder.BorderBrush = HexBrush("#59F05A14");
            _rootBorder.BorderThickness = new Thickness(1);
            _rootBorder.CornerRadius = new CornerRadius(18);

            _clippedContent = new Grid();
            _clippedContent.Clip = new RectangleGeometry(new Rect(0, 0, 758, 518), 17, 17);
            _clippedContent.RowDefinitions.Add(new RowDefinition { Height = new GridLength(210) });
            _clippedContent.RowDefinitions.Add(new RowDefinition { Height = new GridLength(1, GridUnitType.Star) });
            _rootBorder.Child = _clippedContent;

            BuildHeroSection();

            Grid lower = new Grid();
            lower.Margin = new Thickness(28, 18, 28, 22);
            Grid.SetRow(lower, 1);
            _clippedContent.Children.Add(lower);

            BuildSetupView(lower);
            BuildProgressView(lower);
            BuildDoneView(lower);

            Content = _rootBorder;
        }

        private void BuildHeroSection()
        {
            Grid hero = new Grid();
            hero.Background = HexBrush("#080707");
            hero.MouseLeftButtonDown += (s, e) => { if (e.ChangedButton == MouseButton.Left) { try { DragMove(); } catch { } } };

            Image bg = new Image();
            bg.Source = LoadEmbeddedPng("hero-banner.png");
            bg.Stretch = Stretch.UniformToFill;
            RenderOptions.SetBitmapScalingMode(bg, BitmapScalingMode.HighQuality);
            hero.Children.Add(bg);

            // Vertical obsidian fade into #080707
            LinearGradientBrush vFade = new LinearGradientBrush();
            vFade.StartPoint = new Point(0, 0);
            vFade.EndPoint = new Point(0, 1);
            vFade.GradientStops.Add(new GradientStop(HexColor("#28080707"), 0.0));
            vFade.GradientStops.Add(new GradientStop(HexColor("#78080707"), 0.58));
            vFade.GradientStops.Add(new GradientStop(HexColor("#FF080707"), 1.0));
            vFade.Freeze();
            hero.Children.Add(new Border { Background = vFade, IsHitTestVisible = false });

            // Left horizontal vignette so logo & text stay razor-sharp
            LinearGradientBrush hFade = new LinearGradientBrush();
            hFade.StartPoint = new Point(0, 0);
            hFade.EndPoint = new Point(1, 0);
            hFade.GradientStops.Add(new GradientStop(HexColor("#DC080707"), 0.0));
            hFade.GradientStops.Add(new GradientStop(HexColor("#8A080707"), 0.44));
            hFade.GradientStops.Add(new GradientStop(HexColor("#00080707"), 0.78));
            hFade.Freeze();
            hero.Children.Add(new Border { Background = hFade, IsHitTestVisible = false });

            // Window controls top-right
            StackPanel winBtns = new StackPanel
            {
                Orientation = Orientation.Horizontal,
                HorizontalAlignment = HorizontalAlignment.Right,
                VerticalAlignment = VerticalAlignment.Top,
                Margin = new Thickness(0, 14, 16, 0)
            };
            _btnMin = CreateCircleButton("\u2014");
            _btnMin.Margin = new Thickness(0, 0, 8, 0);
            _btnMin.Click += (s, e) => { WindowState = WindowState.Minimized; };
            _btnClose = CreateCircleButton("\u2715");
            _btnClose.Click += (s, e) => { Close(); };
            winBtns.Children.Add(_btnMin);
            winBtns.Children.Add(_btnClose);
            hero.Children.Add(winBtns);

            // Branding bottom-left
            Grid brand = new Grid
            {
                VerticalAlignment = VerticalAlignment.Bottom,
                Margin = new Thickness(28, 0, 28, 16)
            };
            brand.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            brand.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });

            Border iconBox = new Border();
            iconBox.Width = 54;
            iconBox.Height = 54;
            iconBox.CornerRadius = new CornerRadius(13);
            iconBox.Background = HexBrush("#0e0b0a");
            iconBox.BorderBrush = HexBrush("#66F05A14");
            iconBox.BorderThickness = new Thickness(1);
            iconBox.Margin = new Thickness(0, 0, 14, 0);
            iconBox.ClipToBounds = true;
            Image icImg = new Image();
            icImg.Source = LoadEmbeddedPng("icon.png");
            RenderOptions.SetBitmapScalingMode(icImg, BitmapScalingMode.HighQuality);
            iconBox.Child = icImg;
            Grid.SetColumn(iconBox, 0);
            brand.Children.Add(iconBox);

            StackPanel txt = new StackPanel { VerticalAlignment = VerticalAlignment.Center };
            StackPanel titleRow = new StackPanel { Orientation = Orientation.Horizontal, VerticalAlignment = VerticalAlignment.Center };
            titleRow.Children.Add(new TextBlock
            {
                Text = "CINDER ",
                Foreground = HexBrush("#F5ECE4"),
                FontFamily = new FontFamily("Georgia"),
                FontSize = 24,
                FontWeight = FontWeights.Bold
            });
            titleRow.Children.Add(new TextBlock
            {
                Text = "DECK",
                Foreground = HexBrush("#F05A14"),
                FontFamily = new FontFamily("Georgia"),
                FontSize = 24,
                FontWeight = FontWeights.Bold
            });

            Border verPill = new Border
            {
                Background = HexBrush("#2EF05A14"),
                BorderBrush = HexBrush("#70F05A14"),
                BorderThickness = new Thickness(1),
                CornerRadius = new CornerRadius(10),
                Padding = new Thickness(9, 2, 9, 2),
                Margin = new Thickness(12, 0, 0, 0),
                VerticalAlignment = VerticalAlignment.Center
            };
            verPill.Child = new TextBlock
            {
                Text = "v" + InstallerProgram.APP_VERSION + " \u00b7 OFICIAL",
                Foreground = HexBrush("#FFB870"),
                FontSize = 10.5,
                FontWeight = FontWeights.Bold
            };
            titleRow.Children.Add(verPill);
            txt.Children.Add(titleRow);

            txt.Children.Add(new TextBlock
            {
                Text = "Seu hub gamer no PC \u2014 Steam, Epic, Xbox PC, Emuladores e Conquistas.",
                Foreground = HexBrush("#D4C7BE"),
                FontSize = 12.5,
                Margin = new Thickness(0, 3, 0, 0)
            });

            Grid.SetColumn(txt, 1);
            brand.Children.Add(txt);
            hero.Children.Add(brand);

            Grid.SetRow(hero, 0);
            _clippedContent.Children.Add(hero);
        }

        private void BuildSetupView(Grid parent)
        {
            _viewSetup = new Grid();
            _viewSetup.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });
            _viewSetup.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });
            _viewSetup.RowDefinitions.Add(new RowDefinition { Height = new GridLength(1, GridUnitType.Star) });
            _viewSetup.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });

            // Destination Card
            Border card = new Border();
            card.Background = HexBrush("#120e0c");
            card.BorderBrush = HexBrush("#2BF05A14");
            card.BorderThickness = new Thickness(1);
            card.CornerRadius = new CornerRadius(12);
            card.Padding = new Thickness(16, 13, 16, 13);

            StackPanel cardStack = new StackPanel();

            Grid topRow = new Grid { Margin = new Thickness(0, 0, 0, 8) };
            topRow.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            topRow.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });

            TextBlock kicker = new TextBlock
            {
                Text = "PASTA DE INSTALA\u00c7\u00c3O",
                Foreground = HexBrush("#FFB870"),
                FontSize = 10.5,
                FontWeight = FontWeights.Bold
            };
            Grid.SetColumn(kicker, 0);
            topRow.Children.Add(kicker);

            _lblSpace = new TextBlock
            {
                Foreground = HexBrush("#A8998E"),
                FontSize = 11
            };
            Grid.SetColumn(_lblSpace, 1);
            topRow.Children.Add(_lblSpace);
            cardStack.Children.Add(topRow);

            Grid pathRow = new Grid();
            pathRow.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            pathRow.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });

            string defaultDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "Cinder Deck");
            _txtPath = CreateObsidianTextBox(defaultDir);
            _txtPath.TextChanged += (s, e) => RefreshPathState();
            Grid.SetColumn(_txtPath, 0);
            pathRow.Children.Add(_txtPath);

            Button btnBrowse = CreatePillButton("Alterar pasta...", "#1c1512", "#F5ECE4", "#33F05A14", false, 36);
            btnBrowse.Margin = new Thickness(10, 0, 0, 0);
            btnBrowse.Click += OnBrowseFolder;
            Grid.SetColumn(btnBrowse, 1);
            pathRow.Children.Add(btnBrowse);
            cardStack.Children.Add(pathRow);

            _lblModeNote = new TextBlock
            {
                FontSize = 11.5,
                Margin = new Thickness(0, 8, 0, 0)
            };
            cardStack.Children.Add(_lblModeNote);

            card.Child = cardStack;
            Grid.SetRow(card, 0);
            _viewSetup.Children.Add(card);

            // Checkboxes row (2 columns)
            Grid opts = new Grid { Margin = new Thickness(4, 16, 4, 0) };
            opts.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            opts.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });

            StackPanel colL = new StackPanel();
            _chkDesktop = CreateObsidianCheckbox("Criar atalho na \u00c1rea de Trabalho", true);
            _chkDesktop.Margin = new Thickness(0, 0, 0, 10);
            _chkStartMenu = CreateObsidianCheckbox("Criar atalho no Menu Iniciar", true);
            colL.Children.Add(_chkDesktop);
            colL.Children.Add(_chkStartMenu);
            Grid.SetColumn(colL, 0);
            opts.Children.Add(colL);

            StackPanel colR = new StackPanel();
            _chkLaunch = CreateObsidianCheckbox("Abrir o Cinder Deck ao finalizar", true);
            _chkLaunch.Margin = new Thickness(0, 0, 0, 10);
            TextBlock hintPriv = new TextBlock
            {
                Text = "100% offline e sem dados pessoais embutidos.",
                Foreground = HexBrush("#8C7D73"),
                FontSize = 11.5,
                Margin = new Thickness(26, 0, 0, 0)
            };
            colR.Children.Add(_chkLaunch);
            colR.Children.Add(hintPriv);
            Grid.SetColumn(colR, 1);
            opts.Children.Add(colR);

            Grid.SetRow(opts, 1);
            _viewSetup.Children.Add(opts);

            // Bottom Footer
            Grid foot = new Grid { VerticalAlignment = VerticalAlignment.Bottom };
            foot.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            foot.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });

            _btnCancel = CreatePillButton("Cancelar", "#1c1512", "#D4C7BE", "#2EFFFFFF", false, 40);
            _btnCancel.HorizontalAlignment = HorizontalAlignment.Left;
            _btnCancel.Click += (s, e) => { Close(); };
            Grid.SetColumn(_btnCancel, 0);
            foot.Children.Add(_btnCancel);

            _btnInstall = CreatePillButton("INSTALAR AGORA", "#F05A14", "#FFFFFF", "#FF8C42", true, 42);
            _btnInstall.Padding = new Thickness(28, 0, 28, 0);
            _btnInstall.Effect = new DropShadowEffect
            {
                Color = HexColor("#F05A14"),
                BlurRadius = 20,
                ShadowDepth = 0,
                Opacity = 0.52
            };
            _btnInstall.Click += OnStartInstall;
            Grid.SetColumn(_btnInstall, 1);
            foot.Children.Add(_btnInstall);

            Grid.SetRow(foot, 3);
            _viewSetup.Children.Add(foot);

            RefreshPathState();
            parent.Children.Add(_viewSetup);
        }

        private void BuildProgressView(Grid parent)
        {
            _viewProgress = new Grid { Visibility = Visibility.Collapsed };
            _viewProgress.RowDefinitions.Add(new RowDefinition { Height = new GridLength(1, GridUnitType.Star) });
            _viewProgress.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });

            Border box = new Border();
            box.Background = HexBrush("#120e0c");
            box.BorderBrush = HexBrush("#2BF05A14");
            box.BorderThickness = new Thickness(1);
            box.CornerRadius = new CornerRadius(14);
            box.Padding = new Thickness(20, 18, 20, 18);
            box.VerticalAlignment = VerticalAlignment.Center;

            StackPanel st = new StackPanel();
            Grid head = new Grid { Margin = new Thickness(0, 0, 0, 14) };
            head.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            head.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });

            _lblPhase = new TextBlock
            {
                Text = "Extraindo arquivos do Cinder Deck...",
                Foreground = HexBrush("#F5ECE4"),
                FontSize = 15,
                FontWeight = FontWeights.Bold,
                VerticalAlignment = VerticalAlignment.Center
            };
            Grid.SetColumn(_lblPhase, 0);
            head.Children.Add(_lblPhase);

            _lblPct = new TextBlock
            {
                Text = "0%",
                Foreground = HexBrush("#FF8C42"),
                FontSize = 22,
                FontWeight = FontWeights.Heavy
            };
            Grid.SetColumn(_lblPct, 1);
            head.Children.Add(_lblPct);
            st.Children.Add(head);

            _progTrack = new Grid { Height = 12, Margin = new Thickness(0, 0, 0, 12) };
            Border bg = new Border
            {
                Background = HexBrush("#1c1512"),
                BorderBrush = HexBrush("#26F05A14"),
                BorderThickness = new Thickness(1),
                CornerRadius = new CornerRadius(6)
            };

            LinearGradientBrush barGrad = new LinearGradientBrush();
            barGrad.StartPoint = new Point(0, 0);
            barGrad.EndPoint = new Point(1, 0);
            barGrad.GradientStops.Add(new GradientStop(HexColor("#B93208"), 0.0));
            barGrad.GradientStops.Add(new GradientStop(HexColor("#F05A14"), 0.55));
            barGrad.GradientStops.Add(new GradientStop(HexColor("#FFB870"), 1.0));
            barGrad.Freeze();

            _progFill = new Border
            {
                Background = barGrad,
                CornerRadius = new CornerRadius(6),
                HorizontalAlignment = HorizontalAlignment.Left,
                Width = 0
            };
            _progFill.Effect = new DropShadowEffect
            {
                Color = HexColor("#F05A14"),
                BlurRadius = 14,
                ShadowDepth = 0,
                Opacity = 0.62
            };
            _progTrack.Children.Add(bg);
            _progTrack.Children.Add(_progFill);
            st.Children.Add(_progTrack);

            Grid sub = new Grid();
            sub.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            sub.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });

            _lblFile = new TextBlock
            {
                Text = "Preparando arquivos...",
                Foreground = HexBrush("#A8998E"),
                FontSize = 11.5,
                TextTrimming = TextTrimming.CharacterEllipsis
            };
            Grid.SetColumn(_lblFile, 0);
            sub.Children.Add(_lblFile);

            _lblCount = new TextBlock
            {
                Text = "",
                Foreground = HexBrush("#D4C7BE"),
                FontSize = 11.5,
                FontWeight = FontWeights.SemiBold,
                Margin = new Thickness(12, 0, 0, 0)
            };
            Grid.SetColumn(_lblCount, 1);
            sub.Children.Add(_lblCount);
            st.Children.Add(sub);

            box.Child = st;
            Grid.SetRow(box, 0);
            _viewProgress.Children.Add(box);

            // Bottom feature pills
            StackPanel pills = new StackPanel
            {
                Orientation = Orientation.Horizontal,
                HorizontalAlignment = HorizontalAlignment.Center,
                Margin = new Thickness(0, 14, 0, 0)
            };
            pills.Children.Add(CreateFeaturePill("EMBER \u00b7 PRISM \u00b7 Cl\u00e1ssico"));
            pills.Children.Add(CreateFeaturePill("Steam \u00b7 Epic \u00b7 Xbox PC \u00b7 Emuladores"));
            pills.Children.Add(CreateFeaturePill("100% Local e Privado"));
            Grid.SetRow(pills, 1);
            _viewProgress.Children.Add(pills);

            parent.Children.Add(_viewProgress);
        }

        private void BuildDoneView(Grid parent)
        {
            _viewDone = new Grid { Visibility = Visibility.Collapsed };
            _viewDone.RowDefinitions.Add(new RowDefinition { Height = new GridLength(1, GridUnitType.Star) });
            _viewDone.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });

            Border card = new Border();
            card.Background = HexBrush("#120e0c");
            card.BorderBrush = HexBrush("#4DF05A14");
            card.BorderThickness = new Thickness(1);
            card.CornerRadius = new CornerRadius(14);
            card.Padding = new Thickness(22, 18, 22, 18);
            card.VerticalAlignment = VerticalAlignment.Center;

            Grid cg = new Grid();
            cg.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            cg.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });

            Border badge = new Border
            {
                Width = 46,
                Height = 46,
                CornerRadius = new CornerRadius(23),
                Background = HexBrush("#2AF05A14"),
                BorderBrush = HexBrush("#F05A14"),
                BorderThickness = new Thickness(1.5),
                Margin = new Thickness(0, 0, 16, 0),
                VerticalAlignment = VerticalAlignment.Center
            };
            badge.Child = new TextBlock
            {
                Text = "\u2713",
                Foreground = HexBrush("#FFB870"),
                FontSize = 22,
                FontWeight = FontWeights.Bold,
                HorizontalAlignment = HorizontalAlignment.Center,
                VerticalAlignment = VerticalAlignment.Center
            };
            Grid.SetColumn(badge, 0);
            cg.Children.Add(badge);

            StackPanel txt = new StackPanel { VerticalAlignment = VerticalAlignment.Center };
            _lblDoneTitle = new TextBlock
            {
                Text = "Cinder Deck instalado com sucesso!",
                Foreground = HexBrush("#F5ECE4"),
                FontSize = 18,
                FontWeight = FontWeights.Bold
            };
            txt.Children.Add(_lblDoneTitle);
            _lblDoneDetails = new TextBlock
            {
                Text = "Sua cole\u00e7\u00e3o, conquistas e identidade EMBER est\u00e3o prontos.",
                Foreground = HexBrush("#A8998E"),
                FontSize = 12.5,
                TextWrapping = TextWrapping.Wrap,
                Margin = new Thickness(0, 4, 0, 0)
            };
            txt.Children.Add(_lblDoneDetails);
            Grid.SetColumn(txt, 1);
            cg.Children.Add(txt);

            card.Child = cg;
            Grid.SetRow(card, 0);
            _viewDone.Children.Add(card);

            Grid foot = new Grid { VerticalAlignment = VerticalAlignment.Bottom };
            foot.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            foot.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });

            _btnDoneClose = CreatePillButton("Fechar", "#1c1512", "#D4C7BE", "#2EFFFFFF", false, 40);
            _btnDoneClose.HorizontalAlignment = HorizontalAlignment.Left;
            _btnDoneClose.Click += (s, e) => { Close(); };
            Grid.SetColumn(_btnDoneClose, 0);
            foot.Children.Add(_btnDoneClose);

            _btnLaunch = CreatePillButton("INICIAR CINDER DECK", "#F05A14", "#FFFFFF", "#FF8C42", true, 42);
            _btnLaunch.Padding = new Thickness(28, 0, 28, 0);
            _btnLaunch.Effect = new DropShadowEffect
            {
                Color = HexColor("#F05A14"),
                BlurRadius = 20,
                ShadowDepth = 0,
                Opacity = 0.52
            };
            _btnLaunch.Click += (s, e) =>
            {
                LaunchInstalledApp();
                Close();
            };
            Grid.SetColumn(_btnLaunch, 1);
            foot.Children.Add(_btnLaunch);

            Grid.SetRow(foot, 1);
            _viewDone.Children.Add(foot);

            parent.Children.Add(_viewDone);
        }

        private void RefreshPathState()
        {
            string p = (_txtPath.Text ?? "").Trim();
            string freeStr = "";
            try
            {
                if (!string.IsNullOrEmpty(p))
                {
                    string root = Path.GetPathRoot(p);
                    if (!string.IsNullOrEmpty(root))
                    {
                        DriveInfo di = new DriveInfo(root);
                        if (di.IsReady)
                        {
                            double gb = di.AvailableFreeSpace / (1024.0 * 1024.0 * 1024.0);
                            freeStr = string.Format(CultureInfo.GetCultureInfo("pt-BR"), "  \u00b7  Livre: {0:N1} GB", gb);
                        }
                    }
                }
            }
            catch { }
            _lblSpace.Text = "Espa\u00e7o necess\u00e1rio: ~290 MB" + freeStr;

            bool exists = false;
            try { exists = !string.IsNullOrEmpty(p) && File.Exists(Path.Combine(p, "Cinder Deck.exe")); }
            catch { }
            _isUpgradeMode = exists;

            if (exists)
            {
                _lblModeNote.Text = "\u25cf  Atualiza\u00e7\u00e3o detectada \u2014 seus jogos, horas jogadas e saves ser\u00e3o preservados.";
                _lblModeNote.Foreground = HexBrush("#FFB870");
                _btnInstall.Content = "ATUALIZAR AGORA";
            }
            else
            {
                _lblModeNote.Text = "\u25cf  Instala\u00e7\u00e3o limpa \u2014 seus dados locais em AppData nunca s\u00e3o sobrescritos.";
                _lblModeNote.Foreground = HexBrush("#A8998E");
                _btnInstall.Content = "INSTALAR AGORA";
            }
        }

        private void OnBrowseFolder(object sender, RoutedEventArgs e)
        {
            using (WinForms.FolderBrowserDialog dlg = new WinForms.FolderBrowserDialog())
            {
                dlg.Description = "Escolha onde instalar o Cinder Deck:";
                string cur = (_txtPath.Text ?? "").Trim();
                if (Directory.Exists(cur)) dlg.SelectedPath = cur;
                if (dlg.ShowDialog() == WinForms.DialogResult.OK && !string.IsNullOrEmpty(dlg.SelectedPath))
                {
                    string sel = dlg.SelectedPath.TrimEnd('\\');
                    string leaf = Path.GetFileName(sel);
                    if (!leaf.Equals("Cinder Deck", StringComparison.OrdinalIgnoreCase))
                        sel = Path.Combine(sel, "Cinder Deck");
                    _txtPath.Text = sel;
                }
            }
        }

        private void OnStartInstall(object sender, RoutedEventArgs e)
        {
            string targetDir = (_txtPath.Text ?? "").Trim();
            if (string.IsNullOrEmpty(targetDir))
            {
                MessageBox.Show(this, "Informe uma pasta de destino v\u00e1lida.", "Cinder Deck", MessageBoxButton.OK, MessageBoxImage.Warning);
                return;
            }

            bool makeDesktop = _chkDesktop.IsChecked == true;
            bool makeStart = _chkStartMenu.IsChecked == true;
            bool autoLaunch = _chkLaunch.IsChecked == true;
            bool wasUpgrade = _isUpgradeMode;

            _viewSetup.Visibility = Visibility.Collapsed;
            _viewProgress.Visibility = Visibility.Visible;
            _btnClose.IsEnabled = false;

            Thread worker = new Thread(() =>
            {
                try
                {
                    UpdateProgressUI("Encerrando inst\u00e2ncias anteriores do Cinder Deck...", 4, "Verificando processos em segundo plano...", "");
                    InstallerProgram.KillRunningApp();
                    Thread.Sleep(250);

                    InstallerProgram.ExtractEmbeddedPayload(targetDir, (done, total, relFile) =>
                    {
                        double pct = 8.0 + (82.0 * done / total);
                        string countTxt = string.Format("{0} / {1} arquivos", done, total);
                        UpdateProgressUI("Extraindo arquivos do Cinder Deck...", pct, relFile, countTxt);
                    });

                    UpdateProgressUI("Criando atalhos e registrando no Windows...", 95, "Configurando Menu Iniciar e Desinstalador...", "");
                    string mainExe = Path.Combine(targetDir, "Cinder Deck.exe");
                    string uninstExe = Path.Combine(targetDir, "Uninstall Cinder Deck.exe");
                    string iconLoc = InstallerProgram.PrepareVersionedIcon(targetDir, mainExe);
                    _installedExe = mainExe;

                    if (makeDesktop)
                    {
                        string pubLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.CommonDesktopDirectory), "Cinder Deck.lnk");
                        InstallerProgram.CreateShortcut(pubLnk, mainExe, targetDir, iconLoc, "Cinder Deck");
                        try
                        {
                            string usrLnk = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "Cinder Deck.lnk");
                            if (!usrLnk.Equals(pubLnk, StringComparison.OrdinalIgnoreCase) && File.Exists(usrLnk))
                                File.Delete(usrLnk);
                        }
                        catch { }
                    }

                    if (makeStart)
                    {
                        string smDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.CommonPrograms), "Cinder Deck");
                        InstallerProgram.CreateShortcut(Path.Combine(smDir, "Cinder Deck.lnk"), mainExe, targetDir, iconLoc, "Cinder Deck");
                        InstallerProgram.CreateShortcut(Path.Combine(smDir, "Desinstalar Cinder Deck.lnk"), uninstExe, targetDir, uninstExe + ",0", "Desinstalar Cinder Deck");
                    }

                    InstallerProgram.UpdatePinnedTaskbarIcons(mainExe, iconLoc);
                    InstallerProgram.RegisterUninstallEntry(targetDir, mainExe, uninstExe, iconLoc);
                    InstallerProgram.RefreshShellIcons();
                    UpdateProgressUI("Conclu\u00eddo!", 100, "Tudo pronto.", "");
                    Thread.Sleep(200);

                    Dispatcher.BeginInvoke(new Action(() =>
                    {
                        _viewProgress.Visibility = Visibility.Collapsed;
                        _viewDone.Visibility = Visibility.Visible;
                        _btnClose.IsEnabled = true;
                        _lblDoneTitle.Text = wasUpgrade ? "Cinder Deck atualizado com sucesso!" : "Cinder Deck instalado com sucesso!";
                        _lblDoneDetails.Text = string.Format("Instalado em {0}\nSeus jogos, conquistas, horas jogadas e saves foram mantidos intactos.", targetDir);
                        if (autoLaunch)
                        {
                            LaunchInstalledApp();
                        }
                    }));
                }
                catch (Exception ex)
                {
                    Dispatcher.BeginInvoke(new Action(() =>
                    {
                        _btnClose.IsEnabled = true;
                        MessageBox.Show(this, "Erro durante a instala\u00e7\u00e3o:\n\n" + ex.Message, "Erro no Instalador Cinder Deck", MessageBoxButton.OK, MessageBoxImage.Error);
                        _viewProgress.Visibility = Visibility.Collapsed;
                        _viewSetup.Visibility = Visibility.Visible;
                    }));
                }
            });
            worker.IsBackground = true;
            worker.Start();
        }

        private void UpdateProgressUI(string phase, double pct, string file, string countTxt)
        {
            Dispatcher.BeginInvoke(new Action(() =>
            {
                _lblPhase.Text = phase;
                _lblPct.Text = string.Format("{0}%", (int)Math.Round(pct));
                _lblFile.Text = file;
                _lblCount.Text = countTxt;
                double w = _progTrack.ActualWidth > 0 ? _progTrack.ActualWidth : 660;
                _progFill.Width = Math.Max(0, Math.Min(w, w * (pct / 100.0)));
            }));
        }

        private void LaunchInstalledApp()
        {
            try
            {
                if (!string.IsNullOrEmpty(_installedExe) && File.Exists(_installedExe))
                {
                    // Launch non-elevated via explorer.exe so user session and DPAPI work seamlessly
                    ProcessStartInfo psi = new ProcessStartInfo("explorer.exe", "\"" + _installedExe + "\"");
                    psi.UseShellExecute = true;
                    Process.Start(psi);
                }
            }
            catch { }
        }

        private void OnWindowLoaded(object sender, RoutedEventArgs e)
        {
            if (string.IsNullOrEmpty(_previewDir)) return;
            try
            {
                Directory.CreateDirectory(_previewDir);

                // 1. Setup screen
                _viewSetup.Visibility = Visibility.Visible;
                _viewProgress.Visibility = Visibility.Collapsed;
                _viewDone.Visibility = Visibility.Collapsed;
                RenderCurrentFrame(Path.Combine(_previewDir, "installer_welcome.png"));

                // 2. Progress screen
                _viewSetup.Visibility = Visibility.Collapsed;
                _viewProgress.Visibility = Visibility.Visible;
                _viewDone.Visibility = Visibility.Collapsed;
                _lblPhase.Text = "Extraindo arquivos do Cinder Deck...";
                _lblPct.Text = "68%";
                _lblFile.Text = "resources\\app\\web\\app.js";
                _lblCount.Text = "142 / 210 arquivos";
                UpdateLayout();
                double w = _progTrack.ActualWidth > 0 ? _progTrack.ActualWidth : 660;
                _progFill.Width = w * 0.68;
                RenderCurrentFrame(Path.Combine(_previewDir, "installer_progress.png"));

                // 3. Done screen
                _viewProgress.Visibility = Visibility.Collapsed;
                _viewDone.Visibility = Visibility.Visible;
                RenderCurrentFrame(Path.Combine(_previewDir, "installer_done.png"));
            }
            finally { Close(); }
        }

        private void RenderCurrentFrame(string outPath)
        {
            UpdateLayout();
            RenderTargetBitmap rtb = new RenderTargetBitmap(760, 520, 96, 96, PixelFormats.Pbgra32);
            rtb.Render(_rootBorder);
            PngBitmapEncoder enc = new PngBitmapEncoder();
            enc.Frames.Add(BitmapFrame.Create(rtb));
            using (FileStream fs = File.Create(outPath))
                enc.Save(fs);
        }

        private Border CreateFeaturePill(string text)
        {
            Border b = new Border
            {
                Background = HexBrush("#120e0c"),
                BorderBrush = HexBrush("#38F05A14"),
                BorderThickness = new Thickness(1),
                CornerRadius = new CornerRadius(12),
                Padding = new Thickness(12, 5, 12, 5),
                Margin = new Thickness(5, 0, 5, 0)
            };
            b.Child = new TextBlock
            {
                Text = text,
                Foreground = HexBrush("#D4C7BE"),
                FontSize = 11.5,
                FontWeight = FontWeights.SemiBold
            };
            return b;
        }

        private Button CreateCircleButton(string text)
        {
            Button btn = new Button();
            btn.Content = text;
            btn.Width = 28;
            btn.Height = 28;
            btn.FontSize = 11.5;
            btn.FontWeight = FontWeights.Bold;
            btn.Foreground = HexBrush("#F5ECE4");
            btn.Cursor = Cursors.Hand;

            ControlTemplate tpl = new ControlTemplate(typeof(Button));
            FrameworkElementFactory bd = new FrameworkElementFactory(typeof(Border), "bd");
            bd.SetValue(Border.BackgroundProperty, HexBrush("#45080707"));
            bd.SetValue(Border.BorderBrushProperty, HexBrush("#33FFFFFF"));
            bd.SetValue(Border.BorderThicknessProperty, new Thickness(1));
            bd.SetValue(Border.CornerRadiusProperty, new CornerRadius(14));
            FrameworkElementFactory cp = new FrameworkElementFactory(typeof(ContentPresenter));
            cp.SetValue(FrameworkElement.HorizontalAlignmentProperty, HorizontalAlignment.Center);
            cp.SetValue(FrameworkElement.VerticalAlignmentProperty, VerticalAlignment.Center);
            bd.AppendChild(cp);
            tpl.VisualTree = bd;

            Trigger hover = new Trigger { Property = UIElement.IsMouseOverProperty, Value = true };
            hover.Setters.Add(new Setter(Border.BackgroundProperty, HexBrush("#55F05A14"), "bd"));
            hover.Setters.Add(new Setter(Border.BorderBrushProperty, HexBrush("#F05A14"), "bd"));
            tpl.Triggers.Add(hover);

            btn.Template = tpl;
            return btn;
        }

        private Button CreatePillButton(string text, string bgHex, string fgHex, string borderHex, bool bold, double height)
        {
            Button btn = new Button();
            btn.Content = text;
            btn.Height = height;
            btn.FontSize = 12.5;
            btn.FontWeight = bold ? FontWeights.Bold : FontWeights.SemiBold;
            btn.Foreground = HexBrush(fgHex);
            btn.Cursor = Cursors.Hand;
            btn.Padding = new Thickness(18, 0, 18, 0);

            ControlTemplate tpl = new ControlTemplate(typeof(Button));
            FrameworkElementFactory bd = new FrameworkElementFactory(typeof(Border), "bd");
            bd.SetValue(Border.BackgroundProperty, HexBrush(bgHex));
            bd.SetValue(Border.BorderBrushProperty, HexBrush(borderHex));
            bd.SetValue(Border.BorderThicknessProperty, new Thickness(1));
            bd.SetValue(Border.CornerRadiusProperty, new CornerRadius(height / 2.0));
            FrameworkElementFactory cp = new FrameworkElementFactory(typeof(ContentPresenter));
            cp.SetValue(FrameworkElement.HorizontalAlignmentProperty, HorizontalAlignment.Center);
            cp.SetValue(FrameworkElement.VerticalAlignmentProperty, VerticalAlignment.Center);
            cp.SetValue(FrameworkElement.MarginProperty, new Thickness(16, 0, 16, 0));
            bd.AppendChild(cp);
            tpl.VisualTree = bd;

            Trigger hover = new Trigger { Property = UIElement.IsMouseOverProperty, Value = true };
            hover.Setters.Add(new Setter(UIElement.OpacityProperty, 0.9, "bd"));
            tpl.Triggers.Add(hover);

            btn.Template = tpl;
            return btn;
        }

        private TextBox CreateObsidianTextBox(string initialText)
        {
            TextBox tb = new TextBox();
            tb.Text = initialText;
            tb.Height = 36;
            tb.Foreground = HexBrush("#F5ECE4");
            tb.Background = HexBrush("#1c1512");
            tb.CaretBrush = HexBrush("#F05A14");
            tb.SelectionBrush = HexBrush("#55F05A14");
            tb.FontSize = 12.5;
            tb.VerticalContentAlignment = VerticalAlignment.Center;
            tb.Padding = new Thickness(12, 0, 12, 0);
            tb.BorderThickness = new Thickness(1);
            tb.BorderBrush = HexBrush("#33F05A14");

            ControlTemplate tpl = new ControlTemplate(typeof(TextBox));
            FrameworkElementFactory bd = new FrameworkElementFactory(typeof(Border), "bd");
            bd.SetValue(Border.BackgroundProperty, new TemplateBindingExtension(Control.BackgroundProperty));
            bd.SetValue(Border.BorderBrushProperty, new TemplateBindingExtension(Control.BorderBrushProperty));
            bd.SetValue(Border.BorderThicknessProperty, new TemplateBindingExtension(Control.BorderThicknessProperty));
            bd.SetValue(Border.CornerRadiusProperty, new CornerRadius(8));
            FrameworkElementFactory sv = new FrameworkElementFactory(typeof(ScrollViewer), "PART_ContentHost");
            sv.SetValue(FrameworkElement.VerticalAlignmentProperty, VerticalAlignment.Center);
            sv.SetValue(FrameworkElement.MarginProperty, new Thickness(10, 0, 10, 0));
            bd.AppendChild(sv);
            tpl.VisualTree = bd;

            Trigger foc = new Trigger { Property = UIElement.IsFocusedProperty, Value = true };
            foc.Setters.Add(new Setter(Border.BorderBrushProperty, HexBrush("#F05A14"), "bd"));
            tpl.Triggers.Add(foc);

            tb.Template = tpl;
            return tb;
        }

        private CheckBox CreateObsidianCheckbox(string label, bool isChecked)
        {
            CheckBox cb = new CheckBox();
            cb.Content = label;
            cb.IsChecked = isChecked;
            cb.Foreground = HexBrush("#E8DDD4");
            cb.FontSize = 12.5;
            cb.FontWeight = FontWeights.SemiBold;
            cb.Cursor = Cursors.Hand;

            ControlTemplate tpl = new ControlTemplate(typeof(CheckBox));
            FrameworkElementFactory sp = new FrameworkElementFactory(typeof(StackPanel));
            sp.SetValue(StackPanel.OrientationProperty, Orientation.Horizontal);

            FrameworkElementFactory box = new FrameworkElementFactory(typeof(Border), "box");
            box.SetValue(FrameworkElement.WidthProperty, 18.0);
            box.SetValue(FrameworkElement.HeightProperty, 18.0);
            box.SetValue(Border.CornerRadiusProperty, new CornerRadius(5));
            box.SetValue(Border.BorderThicknessProperty, new Thickness(1.5));
            box.SetValue(Border.BorderBrushProperty, HexBrush("#55F05A14"));
            box.SetValue(Border.BackgroundProperty, HexBrush("#1c1512"));
            box.SetValue(FrameworkElement.MarginProperty, new Thickness(0, 0, 8, 0));
            box.SetValue(FrameworkElement.VerticalAlignmentProperty, VerticalAlignment.Center);

            FrameworkElementFactory mark = new FrameworkElementFactory(typeof(TextBlock), "mark");
            mark.SetValue(TextBlock.TextProperty, "\u2713");
            mark.SetValue(TextBlock.FontSizeProperty, 12.0);
            mark.SetValue(TextBlock.FontWeightProperty, FontWeights.Bold);
            mark.SetValue(TextBlock.ForegroundProperty, HexBrush("#FFFFFF"));
            mark.SetValue(FrameworkElement.HorizontalAlignmentProperty, HorizontalAlignment.Center);
            mark.SetValue(FrameworkElement.VerticalAlignmentProperty, VerticalAlignment.Center);
            mark.SetValue(UIElement.VisibilityProperty, Visibility.Collapsed);
            box.AppendChild(mark);

            FrameworkElementFactory cp = new FrameworkElementFactory(typeof(ContentPresenter));
            cp.SetValue(FrameworkElement.VerticalAlignmentProperty, VerticalAlignment.Center);

            sp.AppendChild(box);
            sp.AppendChild(cp);
            tpl.VisualTree = sp;

            Trigger tr = new Trigger { Property = ToggleButton.IsCheckedProperty, Value = true };
            tr.Setters.Add(new Setter(Border.BackgroundProperty, HexBrush("#F05A14"), "box"));
            tr.Setters.Add(new Setter(Border.BorderBrushProperty, HexBrush("#FF8C42"), "box"));
            tr.Setters.Add(new Setter(UIElement.VisibilityProperty, Visibility.Visible, "mark"));
            tpl.Triggers.Add(tr);

            cb.Template = tpl;
            return cb;
        }
    }
}
