using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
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

namespace CinderDeckSetup
{
    public class UninstallerProgram
    {
        [STAThread]
        public static int Main(string[] args)
        {
            string previewDir = null;
            string testDir = null;
            bool silent = false;
            for (int i = 0; i < args.Length; i++)
            {
                string a = args[i] ?? "";
                if (a.StartsWith("--preview=", StringComparison.OrdinalIgnoreCase))
                    previewDir = a.Substring("--preview=".Length).Trim('"');
                else if (a.StartsWith("--test-dir=", StringComparison.OrdinalIgnoreCase))
                    testDir = a.Substring("--test-dir=".Length).Trim('"');
                else if (a.Equals("--silent", StringComparison.OrdinalIgnoreCase) || a.Equals("/S", StringComparison.OrdinalIgnoreCase))
                    silent = true;
            }

            if (!string.IsNullOrEmpty(testDir))
            {
                RunUninstallCore(testDir, false, true, null);
                return 0;
            }

            string installDir = AppDomain.CurrentDomain.BaseDirectory.TrimEnd('\\', '/');
            if (silent)
            {
                RunUninstallCore(installDir, false, false, null);
                return 0;
            }

            Application app = new Application();
            app.ShutdownMode = ShutdownMode.OnMainWindowClose;
            UninstallerWindow win = new UninstallerWindow(installDir, previewDir);
            app.MainWindow = win;
            win.Show();
            app.Run();
            return 0;
        }

        public static bool IsSafeInstallDir(string dir, bool testOnly)
        {
            if (string.IsNullOrEmpty(dir) || !Directory.Exists(dir)) return false;
            string full;
            try { full = Path.GetFullPath(dir).TrimEnd('\\', '/'); }
            catch { return false; }
            if (string.IsNullOrEmpty(full)) return false;

            string root = (Path.GetPathRoot(full) ?? "").TrimEnd('\\', '/');
            if (full.Equals(root, StringComparison.OrdinalIgnoreCase)) return false;

            if (testOnly) return true;

            Environment.SpecialFolder[] protectedFolders = new Environment.SpecialFolder[]
            {
                Environment.SpecialFolder.ProgramFiles,
                Environment.SpecialFolder.ProgramFilesX86,
                Environment.SpecialFolder.Windows,
                Environment.SpecialFolder.System,
                Environment.SpecialFolder.UserProfile,
                Environment.SpecialFolder.DesktopDirectory,
                Environment.SpecialFolder.CommonDesktopDirectory,
                Environment.SpecialFolder.MyDocuments,
                Environment.SpecialFolder.LocalApplicationData,
                Environment.SpecialFolder.ApplicationData,
                Environment.SpecialFolder.CommonApplicationData
            };
            for (int i = 0; i < protectedFolders.Length; i++)
            {
                try
                {
                    string p = Environment.GetFolderPath(protectedFolders[i]);
                    if (!string.IsNullOrEmpty(p) && full.Equals(Path.GetFullPath(p).TrimEnd('\\', '/'), StringComparison.OrdinalIgnoreCase))
                        return false;
                }
                catch { }
            }

            bool hasExe = File.Exists(Path.Combine(full, "Cinder Deck.exe"));
            bool isAppNamedDir = Path.GetFileName(full).Equals("Cinder Deck", StringComparison.OrdinalIgnoreCase);
            return hasExe || isAppNamedDir;
        }

        public static void RunUninstallCore(string targetDir, bool removeAppData, bool testOnly, Action<string, double> onStatus)
        {
            if (onStatus != null) onStatus("Encerrando o Cinder Deck...", 15);
            if (!testOnly)
            {
                KillRunningApp();
                if (onStatus != null) onStatus("Removendo atalhos e registro do Windows...", 35);
                RemoveShortcuts();
                RemoveRegistryEntries();
                if (removeAppData)
                {
                    if (onStatus != null) onStatus("Removendo dados locais em AppData...", 55);
                    string localApp = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
                    TryDeleteDirectory(Path.Combine(localApp, "Cinder Deck"), null);
                    TryDeleteDirectory(Path.Combine(localApp, "Taiga Launcher"), null);
                }
            }

            if (onStatus != null) onStatus("Removendo arquivos do programa...", 75);
            string selfExe = null;
            try { selfExe = Process.GetCurrentProcess().MainModule.FileName; }
            catch { }

            if (IsSafeInstallDir(targetDir, testOnly))
            {
                TryDeleteDirectory(targetDir, selfExe);

                if (!testOnly && Directory.Exists(targetDir))
                {
                    try
                    {
                        string cleanTarget = targetDir.TrimEnd('\\').Replace("'", "''");
                        string psScript = "Start-Sleep -Seconds 2; Remove-Item -LiteralPath '" + cleanTarget + "' -Recurse -Force -ErrorAction SilentlyContinue";
                        string b64 = Convert.ToBase64String(Encoding.Unicode.GetBytes(psScript));
                        ProcessStartInfo psi = new ProcessStartInfo();
                        psi.FileName = "powershell.exe";
                        psi.Arguments = "-NoProfile -NonInteractive -WindowStyle Hidden -EncodedCommand " + b64;
                        psi.CreateNoWindow = true;
                        psi.UseShellExecute = false;
                        psi.WindowStyle = ProcessWindowStyle.Hidden;
                        Process.Start(psi);
                    }
                    catch { }
                }
            }

            if (onStatus != null) onStatus("Desinstalação concluída.", 100);
        }

        private static void KillRunningApp()
        {
            try
            {
                Process[] procs = Process.GetProcessesByName("Cinder Deck");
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

        private static void RemoveShortcuts()
        {
            try
            {
                string pubDesktop = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.CommonDesktopDirectory), "Cinder Deck.lnk");
                if (File.Exists(pubDesktop)) TryDeleteFile(pubDesktop);
            }
            catch { }
            try
            {
                string usrDesktop = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "Cinder Deck.lnk");
                if (File.Exists(usrDesktop)) TryDeleteFile(usrDesktop);
            }
            catch { }
            try
            {
                string pubStart = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.CommonPrograms), "Cinder Deck");
                if (Directory.Exists(pubStart)) TryDeleteDirectory(pubStart, null);
            }
            catch { }
            try
            {
                string usrStart = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), "Cinder Deck");
                if (Directory.Exists(usrStart)) TryDeleteDirectory(usrStart, null);
            }
            catch { }
        }

        private static void RemoveRegistryEntries()
        {
            RegistryView[] views = new RegistryView[] { RegistryView.Registry64, RegistryView.Registry32 };
            for (int v = 0; v < views.Length; v++)
            {
                CleanHiveUninstall(RegistryHive.LocalMachine, views[v]);
                CleanHiveUninstall(RegistryHive.CurrentUser, views[v]);
            }
        }

        private static void CleanHiveUninstall(RegistryHive hive, RegistryView view)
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
                        bool match = sub.Equals("CinderDeck", StringComparison.OrdinalIgnoreCase);
                        if (!match)
                        {
                            try
                            {
                                using (RegistryKey sk = uninst.OpenSubKey(sub, false))
                                {
                                    if (sk != null)
                                    {
                                        object dn = sk.GetValue("DisplayName");
                                        if (dn != null && dn.ToString().StartsWith("Cinder Deck", StringComparison.OrdinalIgnoreCase))
                                            match = true;
                                    }
                                }
                            }
                            catch { }
                        }
                        if (match)
                        {
                            try { uninst.DeleteSubKeyTree(sub, false); }
                            catch { }
                        }
                    }
                }
            }
            catch { }
        }

        private static void TryDeleteFile(string path)
        {
            try
            {
                if (File.Exists(path))
                {
                    File.SetAttributes(path, FileAttributes.Normal);
                    File.Delete(path);
                }
            }
            catch { }
        }

        private static void TryDeleteDirectory(string dir, string skipFileFull)
        {
            if (string.IsNullOrEmpty(dir) || !Directory.Exists(dir)) return;
            string skipNorm = string.IsNullOrEmpty(skipFileFull) ? null : Path.GetFullPath(skipFileFull);
            try
            {
                string[] files = Directory.GetFiles(dir);
                for (int i = 0; i < files.Length; i++)
                {
                    string f = Path.GetFullPath(files[i]);
                    if (skipNorm != null && f.Equals(skipNorm, StringComparison.OrdinalIgnoreCase)) continue;
                    TryDeleteFile(f);
                }
                string[] subdirs = Directory.GetDirectories(dir);
                for (int i = 0; i < subdirs.Length; i++)
                {
                    TryDeleteDirectory(subdirs[i], skipFileFull);
                }
                if (Directory.GetFiles(dir).Length == 0 && Directory.GetDirectories(dir).Length == 0)
                {
                    Directory.Delete(dir, false);
                }
            }
            catch { }
        }
    }

    public class UninstallerWindow : Window
    {
        private readonly string _installDir;
        private readonly string _previewDir;
        private Border _rootBorder;
        private CheckBox _chkData;
        private TextBlock _lblDataHint;
        private TextBlock _lblStatus;
        private StackPanel _pnlConfirm;
        private StackPanel _pnlProgress;
        private StackPanel _pnlDone;
        private Border _progFill;
        private Grid _progTrack;
        private Button _btnUninstall;
        private Button _btnCancel;
        private Button _btnDoneClose;

        private static Color HexColor(string hex) { return (Color)ColorConverter.ConvertFromString(hex); }
        private static SolidColorBrush HexBrush(string hex)
        {
            SolidColorBrush b = new SolidColorBrush(HexColor(hex));
            b.Freeze();
            return b;
        }

        public UninstallerWindow(string installDir, string previewDir)
        {
            _installDir = installDir;
            _previewDir = previewDir;

            Title = "Desinstalar Cinder Deck";
            Width = 516;
            Height = 316;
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
            _rootBorder.CornerRadius = new CornerRadius(16);

            Grid root = new Grid();
            root.RowDefinitions.Add(new RowDefinition { Height = new GridLength(56) });
            root.RowDefinitions.Add(new RowDefinition { Height = new GridLength(1, GridUnitType.Star) });
            root.RowDefinitions.Add(new RowDefinition { Height = new GridLength(66) });
            _rootBorder.Child = root;

            // Header bar (draggable)
            Border header = new Border();
            header.Background = HexBrush("#120e0c");
            header.CornerRadius = new CornerRadius(15, 15, 0, 0);
            header.BorderBrush = HexBrush("#2BF05A14");
            header.BorderThickness = new Thickness(0, 0, 0, 1);
            header.Padding = new Thickness(20, 0, 14, 0);
            header.MouseLeftButtonDown += (s, e) => { if (e.ChangedButton == MouseButton.Left) { try { DragMove(); } catch { } } };

            Grid hGrid = new Grid();
            hGrid.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            hGrid.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            hGrid.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });

            Border iconWrap = new Border();
            iconWrap.Width = 30;
            iconWrap.Height = 30;
            iconWrap.CornerRadius = new CornerRadius(8);
            iconWrap.Background = HexBrush("#0e0b0a");
            iconWrap.BorderBrush = HexBrush("#55F05A14");
            iconWrap.BorderThickness = new Thickness(1);
            iconWrap.Margin = new Thickness(0, 0, 12, 0);
            iconWrap.ClipToBounds = true;
            Image iconImg = new Image();
            iconImg.Source = LoadEmbeddedPng("icon.png");
            RenderOptions.SetBitmapScalingMode(iconImg, BitmapScalingMode.HighQuality);
            iconWrap.Child = iconImg;
            Grid.SetColumn(iconWrap, 0);
            hGrid.Children.Add(iconWrap);

            StackPanel titleStack = new StackPanel { VerticalAlignment = VerticalAlignment.Center };
            titleStack.Children.Add(new TextBlock
            {
                Text = "Desinstalar Cinder Deck",
                Foreground = HexBrush("#F5ECE4"),
                FontSize = 15,
                FontWeight = FontWeights.Bold
            });
            titleStack.Children.Add(new TextBlock
            {
                Text = "Remover o launcher deste computador",
                Foreground = HexBrush("#A8998E"),
                FontSize = 11.5
            });
            Grid.SetColumn(titleStack, 1);
            hGrid.Children.Add(titleStack);

            Button btnX = CreateCircleButton("\u2715");
            btnX.Click += (s, e) => { Close(); };
            Grid.SetColumn(btnX, 2);
            hGrid.Children.Add(btnX);

            header.Child = hGrid;
            Grid.SetRow(header, 0);
            root.Children.Add(header);

            // Body
            Grid body = new Grid();
            body.Margin = new Thickness(22, 16, 22, 12);
            Grid.SetRow(body, 1);
            root.Children.Add(body);

            // Confirm Panel
            _pnlConfirm = new StackPanel();
            _pnlConfirm.Children.Add(new TextBlock
            {
                Text = string.Format("Pasta do programa: {0}", _installDir),
                Foreground = HexBrush("#D4C7BE"),
                FontSize = 12.5,
                TextTrimming = TextTrimming.CharacterEllipsis,
                Margin = new Thickness(0, 0, 0, 12)
            });

            Border dataCard = new Border();
            dataCard.Background = HexBrush("#120e0c");
            dataCard.BorderBrush = HexBrush("#2BF05A14");
            dataCard.BorderThickness = new Thickness(1);
            dataCard.CornerRadius = new CornerRadius(12);
            dataCard.Padding = new Thickness(14, 12, 14, 12);

            StackPanel cardStack = new StackPanel();
            _chkData = CreateObsidianCheckbox("Remover também dados locais (coleção e saves no AppData)", false);
            _chkData.Checked += (s, e) => UpdateDataHint();
            _chkData.Unchecked += (s, e) => UpdateDataHint();
            cardStack.Children.Add(_chkData);

            _lblDataHint = new TextBlock
            {
                Margin = new Thickness(26, 6, 0, 0),
                FontSize = 11.5,
                TextWrapping = TextWrapping.Wrap
            };
            UpdateDataHint();
            cardStack.Children.Add(_lblDataHint);

            dataCard.Child = cardStack;
            _pnlConfirm.Children.Add(dataCard);
            body.Children.Add(_pnlConfirm);

            // Progress Panel
            _pnlProgress = new StackPanel { Visibility = Visibility.Collapsed, VerticalAlignment = VerticalAlignment.Center };
            _lblStatus = new TextBlock
            {
                Text = "Preparando remoção...",
                Foreground = HexBrush("#F5ECE4"),
                FontSize = 13.5,
                FontWeight = FontWeights.SemiBold,
                Margin = new Thickness(0, 0, 0, 12)
            };
            _pnlProgress.Children.Add(_lblStatus);

            _progTrack = new Grid { Height = 10 };
            Border trackBg = new Border { Background = HexBrush("#1c1512"), CornerRadius = new CornerRadius(5) };
            _progFill = new Border
            {
                Background = HexBrush("#F05A14"),
                CornerRadius = new CornerRadius(5),
                HorizontalAlignment = HorizontalAlignment.Left,
                Width = 0
            };
            _progTrack.Children.Add(trackBg);
            _progTrack.Children.Add(_progFill);
            _pnlProgress.Children.Add(_progTrack);
            body.Children.Add(_pnlProgress);

            // Done Panel
            _pnlDone = new StackPanel { Visibility = Visibility.Collapsed, VerticalAlignment = VerticalAlignment.Center };
            _pnlDone.Children.Add(new TextBlock
            {
                Text = "Cinder Deck removido com sucesso.",
                Foreground = HexBrush("#F5ECE4"),
                FontSize = 15,
                FontWeight = FontWeights.Bold,
                Margin = new Thickness(0, 0, 0, 6)
            });
            _pnlDone.Children.Add(new TextBlock
            {
                Text = "Os atalhos e registros do aplicativo foram limpos do Windows.",
                Foreground = HexBrush("#A8998E"),
                FontSize = 12.5,
                TextWrapping = TextWrapping.Wrap
            });
            body.Children.Add(_pnlDone);

            // Footer
            Border footer = new Border();
            footer.Background = HexBrush("#0d0a09");
            footer.BorderBrush = HexBrush("#26F05A14");
            footer.BorderThickness = new Thickness(0, 1, 0, 0);
            footer.CornerRadius = new CornerRadius(0, 0, 15, 15);
            footer.Padding = new Thickness(22, 0, 22, 0);

            StackPanel btnRow = new StackPanel
            {
                Orientation = Orientation.Horizontal,
                HorizontalAlignment = HorizontalAlignment.Right,
                VerticalAlignment = VerticalAlignment.Center
            };

            _btnCancel = CreatePillButton("Cancelar", "#1c1512", "#D4C7BE", "#2EFFFFFF", false);
            _btnCancel.Margin = new Thickness(0, 0, 10, 0);
            _btnCancel.Click += (s, e) => { Close(); };
            btnRow.Children.Add(_btnCancel);

            _btnUninstall = CreatePillButton("Desinstalar", "#ef4444", "#ffffff", "#ef4444", true);
            _btnUninstall.Click += OnStartUninstall;
            btnRow.Children.Add(_btnUninstall);

            _btnDoneClose = CreatePillButton("Fechar", "#F05A14", "#FFFFFF", "#FF8C42", true);
            _btnDoneClose.Visibility = Visibility.Collapsed;
            _btnDoneClose.Click += (s, e) => { Close(); };
            btnRow.Children.Add(_btnDoneClose);

            footer.Child = btnRow;
            Grid.SetRow(footer, 2);
            root.Children.Add(footer);

            Content = _rootBorder;
        }

        private void UpdateDataHint()
        {
            if (_chkData.IsChecked == true)
            {
                _lblDataHint.Text = "Atenção: coleção, notas, screenshots locais e backups serão apagados permanentemente.";
                _lblDataHint.Foreground = HexBrush("#fca5a5");
            }
            else
            {
                _lblDataHint.Text = "Recomendado manter desmarcado: seus jogos, horas jogadas e saves serão preservados.";
                _lblDataHint.Foreground = HexBrush("#FFB870");
            }
        }

        private void OnStartUninstall(object sender, RoutedEventArgs e)
        {
            bool removeData = _chkData.IsChecked == true;
            _pnlConfirm.Visibility = Visibility.Collapsed;
            _pnlProgress.Visibility = Visibility.Visible;
            _btnUninstall.IsEnabled = false;
            _btnCancel.IsEnabled = false;

            Thread t = new Thread(() =>
            {
                UninstallerProgram.RunUninstallCore(_installDir, removeData, false, (msg, pct) =>
                {
                    Dispatcher.BeginInvoke(new Action(() =>
                    {
                        _lblStatus.Text = msg;
                        double w = _progTrack.ActualWidth > 0 ? _progTrack.ActualWidth : 436;
                        _progFill.Width = w * (pct / 100.0);
                    }));
                });

                Dispatcher.BeginInvoke(new Action(() =>
                {
                    _pnlProgress.Visibility = Visibility.Collapsed;
                    _pnlDone.Visibility = Visibility.Visible;
                    _btnCancel.Visibility = Visibility.Collapsed;
                    _btnUninstall.Visibility = Visibility.Collapsed;
                    _btnDoneClose.Visibility = Visibility.Visible;
                }));
            });
            t.IsBackground = true;
            t.Start();
        }

        private void OnWindowLoaded(object sender, RoutedEventArgs e)
        {
            if (!string.IsNullOrEmpty(_previewDir))
            {
                try
                {
                    Directory.CreateDirectory(_previewDir);
                    UpdateLayout();
                    RenderTargetBitmap rtb = new RenderTargetBitmap(516, 316, 96, 96, PixelFormats.Pbgra32);
                    rtb.Render(_rootBorder);
                    PngBitmapEncoder enc = new PngBitmapEncoder();
                    enc.Frames.Add(BitmapFrame.Create(rtb));
                    using (FileStream fs = File.Create(Path.Combine(_previewDir, "uninstaller_ui.png")))
                        enc.Save(fs);
                }
                finally { Close(); }
            }
        }

        private Button CreateCircleButton(string text)
        {
            Button btn = new Button();
            btn.Content = text;
            btn.Width = 28;
            btn.Height = 28;
            btn.FontSize = 11.5;
            btn.FontWeight = FontWeights.Bold;
            btn.Foreground = HexBrush("#D4C7BE");
            btn.Cursor = Cursors.Hand;

            ControlTemplate tpl = new ControlTemplate(typeof(Button));
            FrameworkElementFactory bd = new FrameworkElementFactory(typeof(Border), "bd");
            bd.SetValue(Border.BackgroundProperty, HexBrush("#26FFFFFF"));
            bd.SetValue(Border.CornerRadiusProperty, new CornerRadius(14));
            FrameworkElementFactory cp = new FrameworkElementFactory(typeof(ContentPresenter));
            cp.SetValue(FrameworkElement.HorizontalAlignmentProperty, HorizontalAlignment.Center);
            cp.SetValue(FrameworkElement.VerticalAlignmentProperty, VerticalAlignment.Center);
            bd.AppendChild(cp);
            tpl.VisualTree = bd;

            Trigger hover = new Trigger { Property = UIElement.IsMouseOverProperty, Value = true };
            hover.Setters.Add(new Setter(Border.BackgroundProperty, HexBrush("#55F05A14"), "bd"));
            tpl.Triggers.Add(hover);

            btn.Template = tpl;
            return btn;
        }

        private Button CreatePillButton(string text, string bgHex, string fgHex, string borderHex, bool bold)
        {
            Button btn = new Button();
            btn.Content = text;
            btn.Height = 36;
            btn.Padding = new Thickness(18, 0, 18, 0);
            btn.FontSize = 13;
            btn.FontWeight = bold ? FontWeights.Bold : FontWeights.SemiBold;
            btn.Foreground = HexBrush(fgHex);
            btn.Cursor = Cursors.Hand;

            ControlTemplate tpl = new ControlTemplate(typeof(Button));
            FrameworkElementFactory bd = new FrameworkElementFactory(typeof(Border), "bd");
            bd.SetValue(Border.BackgroundProperty, HexBrush(bgHex));
            bd.SetValue(Border.BorderBrushProperty, HexBrush(borderHex));
            bd.SetValue(Border.BorderThicknessProperty, new Thickness(1));
            bd.SetValue(Border.CornerRadiusProperty, new CornerRadius(18));
            FrameworkElementFactory cp = new FrameworkElementFactory(typeof(ContentPresenter));
            cp.SetValue(FrameworkElement.HorizontalAlignmentProperty, HorizontalAlignment.Center);
            cp.SetValue(FrameworkElement.VerticalAlignmentProperty, VerticalAlignment.Center);
            cp.SetValue(FrameworkElement.MarginProperty, new Thickness(18, 0, 18, 0));
            bd.AppendChild(cp);
            tpl.VisualTree = bd;

            Trigger dis = new Trigger { Property = UIElement.IsEnabledProperty, Value = false };
            dis.Setters.Add(new Setter(UIElement.OpacityProperty, 0.45, "bd"));
            tpl.Triggers.Add(dis);

            btn.Template = tpl;
            return btn;
        }

        private CheckBox CreateObsidianCheckbox(string label, bool isChecked)
        {
            CheckBox cb = new CheckBox();
            cb.Content = label;
            cb.IsChecked = isChecked;
            cb.Foreground = HexBrush("#F5ECE4");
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
