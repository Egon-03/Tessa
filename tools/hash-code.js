// Usage: node tools/hash-code.js 123456
// Prints the SALT and HASH lines to paste into index.html.
const c = require("crypto");
const code = process.argv[2];
if (!code) { console.error("Usage: node tools/hash-code.js <code>"); process.exit(1); }
const salt = c.randomBytes(16).toString("hex");
const hash = c.pbkdf2Sync(code, Buffer.from(salt, "hex"), 300000, 32, "sha256").toString("hex");
console.log('var SALT = "' + salt + '";');
console.log('var HASH = "' + hash + '";');
