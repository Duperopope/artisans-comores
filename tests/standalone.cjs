const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(process.env.SITE_DIR || path.join(__dirname, "../out"));
for (const name of ["index.html", "contact/index.html", "galerie/index.html"]) {
  assert.ok(fs.existsSync(path.join(root, name)), name);
}
for (const entry of fs.readdirSync(root, { recursive: true, withFileTypes: true })) {
  const name = path.relative(root, path.join(entry.parentPath, entry.name)).replaceAll("\\", "/");
  assert.doesNotMatch(name, /^(?:auth|dashboard)(?:\/|$)/, name);
  if (!entry.isFile() || !/\.(?:html|js|json|txt|xml)$/.test(name)) continue;
  const content = fs.readFileSync(path.join(root, name), "utf8");
  if (/supabase\.co|@gmail\.com|wa\.me\/|NEXT_PUBLIC_SUPABASE|\/auth\/callback|artisans-comores\.com/i.test(content)) {
    throw new Error("Unexpected external integration or contact in " + name);
  }
}
console.log("Standalone export verified.");
