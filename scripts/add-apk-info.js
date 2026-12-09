// Release step: after the APK is built, write its size and SHA-256 into site/version.json, so the app can check the
// file it downloads before it offers to install it. usage: node scripts/add-apk-info.js [site-dir]
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dir = path.resolve(process.argv[2] || path.join(__dirname, '..', 'site'));
const vf = path.join(dir, 'version.json');
const v = JSON.parse(fs.readFileSync(vf, 'utf8'));
const apk = path.join(dir, v.apk || 'turnaround.apk');
if (!fs.existsSync(apk)) { console.error(`add-apk-info: ${apk} is missing`); process.exit(1); }
const b = fs.readFileSync(apk);
v.apk = path.basename(apk);
v.apkSize = b.length;
v.apkSha256 = crypto.createHash('sha256').update(b).digest('hex');
fs.writeFileSync(vf, JSON.stringify(v, null, 2) + '\n');
console.log(`version.json now carries the APK's size (${(b.length / 1048576).toFixed(1)} MB) and hash`);
