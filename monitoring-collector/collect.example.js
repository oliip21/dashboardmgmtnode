"use strict";

// Demonstration template only. Configure a lab/test target you own.
// Credentials must come from the process environment and must never be committed.
const { Client } = require("ssh2");
const required = ["DEMO_SSH_HOST", "DEMO_SSH_USER", "DEMO_SSH_PASSWORD", "DEMO_SSH_SHA256_FINGERPRINT"];
for (const name of required) {
  if (!process.env[name]) throw new Error(`Required environment variable is missing: ${name}`);
}

const command = "show system status"; // Replace only with a read-only command for your lab device.
const expectedFingerprint = process.env.DEMO_SSH_SHA256_FINGERPRINT.replace(/^SHA256:/i, "").replace(/=+$/, "");
const client = new Client();
const timeout = setTimeout(() => { client.end(); console.error("SSH command timed out"); process.exitCode = 1; }, 30000);

client.on("ready", () => {
  client.exec(command, (error, stream) => {
    if (error) { clearTimeout(timeout); client.end(); throw error; }
    let output = "";
    stream.on("data", chunk => { output += chunk.toString("utf8"); });
    stream.stderr.on("data", () => {}); // Avoid printing device output that may contain sensitive values.
    stream.on("close", code => {
      clearTimeout(timeout);
      client.end();
      if (code !== 0) { console.error(`Read-only command failed (exit ${code})`); process.exitCode = 1; return; }
      console.log(`Command completed successfully; received ${Buffer.byteLength(output)} bytes. Output not displayed.`);
    });
  });
}).on("error", error => {
  clearTimeout(timeout);
  console.error(`SSH connection failed: ${error.message}`);
  process.exitCode = 1;
}).connect({
  host: process.env.DEMO_SSH_HOST,
  port: Number(process.env.DEMO_SSH_PORT || 22),
  username: process.env.DEMO_SSH_USER,
  password: process.env.DEMO_SSH_PASSWORD,
  readyTimeout: 15000,
  hostHash: "sha256",
  hostVerifier: hash => hash.replace(/=+$/, "") === expectedFingerprint
});
