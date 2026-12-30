/** Starts the built site plus a stand-in for the email service, so tests never send real mail. */
import { spawn } from "node:child_process";
import http from "node:http";

export async function startSite(port = 3111) {
  const mails = [];
  const mail = http.createServer((q, r) => { let b = ""; q.on("data", (c) => (b += c)); q.on("end", () => { mails.push(JSON.parse(b)); r.writeHead(200).end("{}"); }); });
  await new Promise((ok) => mail.listen(port + 1, "127.0.0.1", ok));
  const env = { ...process.env, RESEND_API_KEY: "test", LEAD_FROM: "Test <test@example.com>", LEAD_TO: "owner@example.com", RESEND_API_URL: `http://127.0.0.1:${port + 1}` };
  const app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { env, stdio: ["ignore", "ignore", "inherit"] });
  const base = `http://localhost:${port}`;
  for (let i = 0; i < 60; i++) { try { if ((await fetch(base)).ok) break; } catch { /* starting */ } await new Promise((r) => setTimeout(r, 250)); }
  return { base, mails, stop() { app.kill(); mail.close(); } };
}
