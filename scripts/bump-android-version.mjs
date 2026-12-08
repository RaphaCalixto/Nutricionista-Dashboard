import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const gradlePath = path.join(rootDir, 'android', 'app', 'build.gradle');
const pkgPath = path.join(rootDir, 'package.json');

const arg = (process.argv[2] || 'patch').trim();

const gradleContent = fs.readFileSync(gradlePath, 'utf8');
const codeMatch = gradleContent.match(/versionCode\s+(\d+)/);
const nameMatch = gradleContent.match(/versionName\s+"([^"]+)"/);

if (!codeMatch || !nameMatch) {
  console.error('Could not find versionCode or versionName in android/app/build.gradle');
  process.exit(1);
}

const currentCode = parseInt(codeMatch[1], 10);
const currentName = nameMatch[1];
const nextCode = currentCode + 1;

function computeNextVersionName(current, mode) {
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

const nextName = computeNextVersionName(currentName, arg);

const updatedGradle = gradleContent
  .replace(/versionCode\s+\d+/, `versionCode ${nextCode}`)
  .replace(/versionName\s+"[^"]+"/, `versionName "${nextName}"`);

fs.writeFileSync(gradlePath, updatedGradle, 'utf8');

const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.version = nextName;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');

console.log(`Android version bumped successfully:`);
console.log(`  versionCode: ${currentCode} -> ${nextCode}`);
console.log(`  versionName: ${currentName} -> ${nextName}`);
console.log(`  package.json version synced to ${nextName}`);
