// A CommonJS dependency that internally require()s a Node builtin, the way
// node-forge does (require("crypto")). Pulling this into the SSR graph makes
// rolldown emit `createRequire(import.meta.url)` for CJS interop.
const crypto = require('node:crypto');
module.exports.token = () => crypto.randomBytes(8).toString('hex');
