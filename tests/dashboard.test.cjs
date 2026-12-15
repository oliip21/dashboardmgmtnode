const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const data = JSON.parse(fs.readFileSync(path.join(root, "data", "nodes.json"), "utf8"));

test("portfolio demo uses synthetic identifiers and has valid node data", () => {
  assert.equal(data.length, 5);
  assert.ok(data.every(node => node.id.startsWith("demo-node-") && node.kode.startsWith("NOD-")));
  assert.ok(data.every(node => ["SITE ALPHA", "SITE BRAVO", "SITE CHARLIE"].includes(node.site)));
  assert.ok(data.every(node => Number.isFinite(node.jarak_km)));
});

test("portfolio site navigation contains only synthetic site names", () => {
  const siteNames = [...html.matchAll(/data-site="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(siteNames, ["SITE ALPHA", "SITE BRAVO", "SITE CHARLIE", "SITE DELTA", "SITE ECHO"]);
});

test("dashboard demo is self-contained and escapes rendered text", () => {
  assert.match(html, /Dashboard Node HFC & FTTH/);
  assert.match(html, /id="viewCore"/);
  assert.match(html, /class="site-sidebar"/);
  assert.match(html, /SITE ALPHA/);
  assert.match(html, /SITE ECHO/);
  assert.match(html, /CMTS-DEMO-/);
  assert.match(html, /window\.PORTFOLIO_DEMO = true/);
  assert.match(html, /DEMO_ONLY_NO_NETWORK/);
  assert.match(html, /id="tabCore"/);
  assert.match(html, /id="viewRak"/);
  assert.match(html, /replace\(\/\[&<>"'\]\//);
  assert.doesNotMatch(html, /chucfpmibodxnqisyygl|sb_publishable_[A-Za-z0-9]+/i);
  assert.doesNotMatch(html, /HUB KUSUMA BANGSA|HUB PAKIS|HUB RUNGKUT|HUB SIDOARJO|HUB GRESIK/);
  assert.match(html, /onclick="pilihSite\(/i);
});
