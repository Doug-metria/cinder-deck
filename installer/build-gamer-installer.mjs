import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const version = pkg.version || '4.0.0';

const args = new Set(process.argv.slice(2));
const skipDir = args.has('--skip-dir');
const previewBuilds = args.has('--preview-builds');

const fw = 'C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319';
const csc = path.join(fw, 'csc.exe');
const wpf = path.join(fw, 'WPF');

if (!fs.existsSync(csc)) throw new Error('csc.exe não encontrado em: ' + csc);

const distDir = path.join(rootDir, 'dist');
const unpackedDir = path.join(distDir, 'win-unpacked');
const payloadZip = path.join(distDir, 'cinder-payload.zip');
const appManifest = path.join(__dirname, 'app.manifest');
const previewManifest = path.join(__dirname, 'preview.manifest');
const appIcon = path.join(rootDir, 'desktop', 'icon.ico');
const appPng = path.join(rootDir, 'desktop', 'icon.png');
const heroBanner = path.join(__dirname, 'hero-banner.png');

function run(exe, cmdArgs, extraEnv) {
  execFileSync(exe, cmdArgs, {
    cwd: rootDir,
    stdio: 'inherit',
    env: { ...process.env, CSC_IDENTITY_AUTO_DISCOVERY: 'false', ...(extraEnv || {}) }
  });
}

function compileCSharp({ src, outExe, manifest, resources = [] }) {
  const cscArgs = [
    '/nologo',
    '/platform:x64',
    '/target:winexe',
    '/optimize+',
    `/win32icon:${appIcon}`,
    `/win32manifest:${manifest}`,
    `/out:${outExe}`,
    `/r:${path.join(wpf, 'PresentationFramework.dll')}`,
    `/r:${path.join(wpf, 'PresentationCore.dll')}`,
    `/r:${path.join(wpf, 'WindowsBase.dll')}`,
    `/r:${path.join(fw, 'System.Xaml.dll')}`,
    `/r:${path.join(fw, 'System.IO.Compression.dll')}`,
    `/r:${path.join(fw, 'System.IO.Compression.FileSystem.dll')}`,
    `/r:${path.join(fw, 'System.Windows.Forms.dll')}`,
    `/r:${path.join(fw, 'System.Drawing.dll')}`,
    ...resources.map(([file, name]) => `/resource:${file},${name}`),
    src
  ];
  run(csc, cscArgs);
}

function appendPayload(stubPath, zipPath, outSetupPath) {
  const stubStat = fs.statSync(stubPath);
  const zipStat = fs.statSync(zipPath);
  const trailer = Buffer.alloc(24);
  trailer.writeBigInt64LE(BigInt(stubStat.size), 0);
  trailer.writeBigInt64LE(BigInt(zipStat.size), 8);
  Buffer.from('CDZIP001', 'ascii').copy(trailer, 16);

  if (fs.existsSync(outSetupPath)) fs.unlinkSync(outSetupPath);
  const outFd = fs.openSync(outSetupPath, 'w');
  try {
    const buf = Buffer.allocUnsafe(4 * 1024 * 1024);
    for (const srcFile of [stubPath, zipPath]) {
      const inFd = fs.openSync(srcFile, 'r');
      try {
        while (true) {
          const n = fs.readSync(inFd, buf, 0, buf.length, null);
          if (n <= 0) break;
          fs.writeSync(outFd, buf, 0, n);
        }
      } finally {
        fs.closeSync(inFd);
      }
    }
    fs.writeSync(outFd, trailer, 0, trailer.length);
  } finally {
    fs.closeSync(outFd);
  }
}

console.log('1/4 Preparando dist/win-unpacked...');
if (!skipDir || !fs.existsSync(path.join(unpackedDir, 'Cinder Deck.exe'))) {
  run(process.execPath, [path.join(rootDir, 'node_modules', 'electron-builder', 'cli.js'), '--win', 'dir', '--x64']);
}

console.log('2/4 Compilando Dark OLED Uninstaller...');
const uninstOut = path.join(unpackedDir, 'Uninstall Cinder Deck.exe');
compileCSharp({
  src: path.join(__dirname, 'Uninstaller.cs'),
  outExe: uninstOut,
  manifest: appManifest,
  resources: [[appPng, 'icon.png']]
});

console.log('3/4 Compactando payload do Cinder Deck...');
if (fs.existsSync(payloadZip)) fs.unlinkSync(payloadZip);
run('powershell.exe', [
  '-NoProfile',
  '-ExecutionPolicy',
  'Bypass',
  '-Command',
  `Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::CreateFromDirectory('${unpackedDir.replace(/'/g, "''")}', '${payloadZip.replace(/'/g, "''")}', [System.IO.Compression.CompressionLevel]::Optimal, $false)`
]);

console.log('4/4 Compilando Dark OLED AAA Installer...');
const stubExe = path.join(distDir, 'CinderDeckSetupStub.exe');
const finalSetup = path.join(distDir, `Cinder Deck Setup ${version}.exe`);
compileCSharp({
  src: path.join(__dirname, 'Installer.cs'),
  outExe: stubExe,
  manifest: appManifest,
  resources: [
    [heroBanner, 'hero-banner.png'],
    [appPng, 'icon.png']
  ]
});
appendPayload(stubExe, payloadZip, finalSetup);
try { fs.unlinkSync(stubExe); } catch {}

if (previewBuilds) {
  console.log('Compilando binários de preview/teste (asInvoker)...');
  const uninstPrev = path.join(distDir, 'UninstallPreview.exe');
  compileCSharp({
    src: path.join(__dirname, 'Uninstaller.cs'),
    outExe: uninstPrev,
    manifest: previewManifest,
    resources: [[appPng, 'icon.png']]
  });
  const stubPrev = path.join(distDir, 'CinderDeckSetupPreviewStub.exe');
  const setupPrev = path.join(distDir, 'CinderDeckSetupPreview.exe');
  compileCSharp({
    src: path.join(__dirname, 'Installer.cs'),
    outExe: stubPrev,
    manifest: previewManifest,
    resources: [
      [heroBanner, 'hero-banner.png'],
      [appPng, 'icon.png']
    ]
  });
  appendPayload(stubPrev, payloadZip, setupPrev);
  try { fs.unlinkSync(stubPrev); } catch {}
}

const stat = fs.statSync(finalSetup);
console.log(`SETUP_BUILT path=${finalSetup} sizeMB=${(stat.size / 1048576).toFixed(2)}`);
