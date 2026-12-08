import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const pkgPath = path.join(rootDir, 'package.json');
const gradlePath = path.join(rootDir, 'android', 'app', 'build.gradle');
const pbxprojPath = path.join(rootDir, 'ios', 'App', 'App.xcodeproj', 'project.pbxproj');

const arg = (process.argv[2] || 'patch').trim();

const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const currentVersion = pkg.version || '1.0.0';

function computeNextVersion(current, mode) {
  if (/^\d+\.\d+\.\d+$/.test(mode)) {
    return mode;
  }
  const parts = current.split('.').map((n) => parseInt(n, 10) || 0);
  while (parts.length < 3) parts.push(0);
  let [major, minor, patch] = parts;

  if (mode === 'major') {
    major += 1;
    minor = 0;
    patch = 0;
  } else if (mode === 'minor') {
    minor += 1;
    patch = 0;
  } else {
    patch += 1;
  }

  return `${major}.${minor}.${patch}`;
}

const nextVersion = computeNextVersion(currentVersion, arg);

// 1. Update package.json
pkg.version = nextVersion;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
console.log(`package.json: ${currentVersion} -> ${nextVersion}`);

// 2. Update Android build.gradle (if present)
if (fs.existsSync(gradlePath)) {
  const gradle = fs.readFileSync(gradlePath, 'utf8');
  const codeMatch = gradle.match(/versionCode\s+(\d+)/);
  if (codeMatch) {
    const currentCode = parseInt(codeMatch[1], 10);
    const nextCode = currentCode + 1;
    const updatedGradle = gradle
      .replace(/versionCode\s+\d+/, `versionCode ${nextCode}`)
      .replace(/versionName\s+"[^"]+"/, `versionName "${nextVersion}"`);
    fs.writeFileSync(gradlePath, updatedGradle, 'utf8');
    console.log(`Android: versionCode ${currentCode} -> ${nextCode}, versionName -> ${nextVersion}`);
  }
}

// 3. Update iOS project.pbxproj (if present)
if (fs.existsSync(pbxprojPath)) {
  const pbx = fs.readFileSync(pbxprojPath, 'utf8');
  const buildMatch = pbx.match(/CURRENT_PROJECT_VERSION\s*=\s*(\d+);/);
  if (buildMatch) {
    const currentBuild = parseInt(buildMatch[1], 10);
    const nextBuild = currentBuild + 1;
    const updatedPbx = pbx
      .replace(/CURRENT_PROJECT_VERSION\s*=\s*\d+;/g, `CURRENT_PROJECT_VERSION = ${nextBuild};`)
      .replace(/MARKETING_VERSION\s*=\s*[^;]+;/g, `MARKETING_VERSION = ${nextVersion};`);
    fs.writeFileSync(pbxprojPath, updatedPbx, 'utf8');
    console.log(`iOS: CURRENT_PROJECT_VERSION ${currentBuild} -> ${nextBuild}, MARKETING_VERSION -> ${nextVersion}`);
  }
}
