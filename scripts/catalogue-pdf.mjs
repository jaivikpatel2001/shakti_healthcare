// Prints the pages of the catalogue to the PDF that visitors download: real text, A4, with bookmarks. Uses the Chrome or Edge on this computer.
// Start the website first (npm run dev), then run: npm run catalogue:pdf -- http://localhost:3000
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:3000";
const file = `public${readFileSync("src/content/catalogue.ts", "utf8").match(/file: "(.+)"/)[1]}`;
const browser = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((path) => path && existsSync(path));
if (!browser) throw new Error("No Chrome or Edge found. Set CHROME_PATH to one.");

const profile = mkdtempSync(join(tmpdir(), "catalogue-"));
const child = spawn(browser, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
try {
  const port = await new Promise((resolve, reject) => {
    child.stderr.on("data", (text) => /127\.0\.0\.1:(\d+)/.test(text) && resolve(RegExp.$1));
    child.on("exit", () => reject(new Error("The browser did not start.")));
  });
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const socket = new WebSocket(tabs.find(({ type }) => type === "page").webSocketDebuggerUrl);
  await new Promise((resolve) => (socket.onopen = resolve));
  const waiting = new Map();
  let id = 0;
  socket.onmessage = ({ data }) => {
    const answer = JSON.parse(data);
    waiting.get(answer.id)?.(answer);
  };
  const send = async (method, params = {}) => {
    const { result, error } = await new Promise((resolve) => {
      waiting.set(++id, resolve);
      socket.send(JSON.stringify({ id, method, params }));
    });
    if (error ?? result.exceptionDetails) throw new Error(`${method}: ${error?.message ?? result.exceptionDetails.exception?.description}`);
    return result;
  };

  // Three times the usual sharpness, so the pictures are large enough for paper.
  await send("Emulation.setDeviceMetricsOverride", { width: 1100, height: 1400, deviceScaleFactor: 3, mobile: false });
  // JPEG goes into a PDF as it is. Any other kind is unpacked first and makes the file ten times as large.
  await send("Emulation.setDisabledImageTypes", { imageTypes: ["avif", "webp"] });
  await send("Page.enable");
  await send("Page.navigate", { url: `${base}/product-catalogue` });
  // The printed pages are laid out only for paper, and pictures out of sight are not fetched until someone asks for them.
  await send("Emulation.setEmulatedMedia", { media: "print" });
  const { result } = await send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `new Promise((done, stop) => {
      const end = Date.now() + 60000;
      (function look() {
        const pages = document.querySelectorAll("[data-ready] > :last-child > article");
        const pictures = [...pages].flatMap((page) => [...page.querySelectorAll("img")]);
        pictures.forEach((picture) => (picture.loading = "eager"));
        if (pages.length && pictures.every((picture) => picture.complete && picture.naturalWidth)) document.fonts.ready.then(() => done(pages.length));
        else if (Date.now() > end) stop(new Error("The pages or their pictures did not load."));
        else setTimeout(look, 200);
      })();
    })`,
  });
  const { data } = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, generateTaggedPDF: true, generateDocumentOutline: true });
  const pdf = Buffer.from(data, "base64");
  const sheets = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g).length;
  if (sheets !== result.value) throw new Error(`${sheets} sheets of paper for ${result.value} pages. A page is too full.`);
  writeFileSync(file, pdf);
  console.log(`${file}: ${sheets} pages, ${Math.round(pdf.length / 1024)} kB`);
  await send("Browser.close").catch(() => {});
} finally {
  child.kill();
  setTimeout(() => rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }), 500);
}
