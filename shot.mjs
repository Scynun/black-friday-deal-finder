// Screenshot Friday Ledger with local headless Chromium over CDP.
// Connects to a Chrome already running on 127.0.0.1:9333.
// Usage: node shot.mjs  (writes screenshots/1-deals.jpg etc.)
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = fileURLToPath(new URL(".", import.meta.url));
const app = path.join(here, "app", "index.html");
const shotsDir = path.join(here, "screenshots");

const SHOTS = [
  { file: "1-deals.jpg", url: "file://" + app, w: 1280, h: 800 },
  { file: "2-deal.jpg", url: "file://" + app + "#/deal/macbook-air-m5", w: 1280, h: 800 },
  { file: "3-tvs.jpg", url: "file://" + app + "#/cat/TVs", w: 1280, h: 800 },
  { file: "4-deals-phone.jpg", url: "file://" + app, w: 390, h: 844 }
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let msgId = 0;
const pending = new Map();
const consoleErrors = [];

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    ws.onopen = () => resolve(ws);
    ws.onerror = (e) => reject(new Error("ws error: " + JSON.stringify(e)));
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const { res, rej } = pending.get(m.id);
        pending.delete(m.id);
        m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
      }
      if (m.method === "Runtime.exceptionThrown") {
        consoleErrors.push("EXCEPTION: " + JSON.stringify(m.params.exceptionDetails).slice(0, 400));
      }
      if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") {
        consoleErrors.push("CONSOLE ERROR: " + JSON.stringify(m.params.args).slice(0, 400));
      }
    };
  });
}

function send(ws, method, params = {}) {
  const id = ++msgId;
  return new Promise((res, rej) => {
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

const list = await (await fetch("http://127.0.0.1:9333/json/list")).json();
const page = list.find((t) => t.type === "page");
if (!page) throw new Error("no page target: " + JSON.stringify(list).slice(0, 300));
console.log("target:", page.url);
const ws = await connect(page.webSocketDebuggerUrl);
await send(ws, "Runtime.enable");
await send(ws, "Page.enable");

for (const s of SHOTS) {
  consoleErrors.length = 0;
  await send(ws, "Emulation.setDeviceMetricsOverride", {
    width: s.w, height: s.h, deviceScaleFactor: 1, mobile: s.w < 500
  });
  await send(ws, "Page.navigate", { url: s.url });
  await sleep(2500);
  const shot = await send(ws, "Page.captureScreenshot", { format: "jpeg", quality: 85 });
  const buf = Buffer.from(shot.data, "base64");
  writeFileSync(path.join(shotsDir, s.file), buf);
  console.log(s.file, buf.length, "bytes", consoleErrors.length ? "ERRORS: " + consoleErrors.join(" | ") : "no console errors");
}
ws.close();
process.exit(0);
