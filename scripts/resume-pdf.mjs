// Saves /resume as public/kaushal-rathod-resume.pdf using the page's print CSS (A4).
// Usage: start the site (npm run dev or npm start), then: npm run resume:pdf
// Optional: RESUME_URL=http://localhost:3000/resume CHROME=google-chrome
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const url = process.env.RESUME_URL ?? "http://localhost:3000/resume";
const chromePath = process.env.CHROME ?? "google-chrome";
const output = "public/kaushal-rathod-resume.pdf";
const port = 9333;

const profileDir = mkdtempSync(join(tmpdir(), "resume-pdf-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--disable-gpu",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profileDir}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function pageSocketUrl() {
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      const page = targets.find((target) => target.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      // Chrome is still starting.
    }
    await sleep(200);
  }
  throw new Error("Chrome did not start");
}

try {
  const socket = new WebSocket(await pageSocketUrl());
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });

  let nextId = 0;
  const pending = new Map();
  const listeners = new Map();
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    } else if (message.method && listeners.has(message.method)) {
      listeners.get(message.method)();
    }
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });

  await send("Page.enable");
  const loaded = new Promise((resolve) => listeners.set("Page.loadEventFired", resolve));
  const navigation = await send("Page.navigate", { url });
  if (navigation.errorText) throw new Error(`Could not open ${url}: ${navigation.errorText}`);
  await loaded;
  await send("Runtime.evaluate", { expression: "document.fonts.ready", awaitPromise: true });

  const { data } = await send("Page.printToPDF", {
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: false,
  });
  writeFileSync(output, Buffer.from(data, "base64"));
  console.log(`Saved ${output}`);
  socket.close();
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(profileDir, { recursive: true, force: true });
}
