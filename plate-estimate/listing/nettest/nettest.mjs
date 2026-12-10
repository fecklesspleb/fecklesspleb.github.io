// Network test: does a photo scan on the LIVE Plate Estimate site send image bytes anywhere?
import { chromium } from "playwright";
import fs from "fs";
const SITE = "https://fecklesspleb.github.io/plate-estimate/";
const PHOTO = "/workspace/bolt/plate-seo/nettest/test-meal.jpg";
const photo = fs.readFileSync(PHOTO);
const jpegB64 = photo.toString("base64");
const pngB64Head = Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]).toString("base64");
const log = [];            // all requests from CDP (any target incl. workers)
let phase = "load";
const browser = await chromium.launch();
const ctx = await browser.newContext({ recordHar: { path: "har/plate-estimate-live.har", content: "omit" } });
const page = await ctx.newPage();
const cdp = await ctx.newCDPSession(page);
await cdp.send("Network.enable");
try { await cdp.send("Target.setAutoAttach", { autoAttach: true, waitForDebuggerOnStart: false, flatten: true }); } catch {}
const bodyOf = r => {
  if (!r) return null;
  if (r.postData) return Buffer.from(r.postData, r.hasPostData ? "latin1" : "utf8");
  if (r.postDataEntries) return Buffer.concat(r.postDataEntries.map(e => Buffer.from(e.bytes || "", "base64")));
  return null;
};
const analyse = (url, body) => {
  const flags = [];
  const u = url || "";
  if (/data:image/i.test(u)) flags.push("url:data:image");
  if (u.includes("/9j/")) flags.push("url:/9j/");
  if (body && body.length) {
    if (body[0] === 0xff && body[1] === 0xd8 && body[2] === 0xff) flags.push("body:JPEG-magic");
    if (body[0] === 0x89 && body[1] === 0x50 && body[2] === 0x4e) flags.push("body:PNG-magic");
    const s = body.toString("latin1");
    if (s.includes("data:image")) flags.push("body:data:image");
    if (s.includes("/9j/")) flags.push("body:/9j/");
    if (s.includes(jpegB64.slice(0, 64))) flags.push("body:contains-test-photo-base64");
    if (body.includes(photo.subarray(0, 64))) flags.push("body:contains-test-photo-bytes");
    if (s.includes(pngB64Head)) flags.push("body:png-base64");
  }
  return flags;
};
const events = { websockets: [], beacons: [] };
cdp.on("Network.requestWillBeSent", e => {
  const r = e.request; const body = bodyOf(r);
  log.push({ phase, url: r.url, method: r.method, type: e.type, bodySize: body ? body.length : (r.hasPostData ? -1 : 0),
    bodySnippet: body ? body.toString("latin1").slice(0, 300) : "", imageFlags: analyse(r.url, body), status: null });
  if (e.type === "Ping") events.beacons.push(r.url);
});
cdp.on("Network.responseReceived", e => { for (let i = log.length - 1; i >= 0; i--) if (log[i].url === e.response.url && log[i].status === null) { log[i].status = e.response.status; break; } });
cdp.on("Network.webSocketCreated", e => events.websockets.push(e.url));
cdp.on("Network.loadingFailed", e => { /* recorded later */ });
const pageLog = [];
page.on("request", r => pageLog.push({ phase, url: r.url(), method: r.method(), type: r.resourceType(), postDataSize: r.postDataBuffer() ? r.postDataBuffer().length : 0 }));
const result = { site: SITE, photo: PHOTO, photoBytes: photo.length, steps: [] };
await page.goto(SITE + "?nettest=" + Date.now(), { waitUntil: "load" });
await page.waitForTimeout(2000);
result.steps.push("page loaded; requests so far " + log.length);
phase = "before-scan-settled";
phase = "photo-scan";
await page.setInputFiles("#photo", PHOTO);
// wait for scan finish: guesses rendered or estimate visible, status not busy
await page.waitForFunction(() => {
  const st = document.getElementById("status");
  const g = document.getElementById("guesses-wrap");
  return g && !g.hidden && st && !st.className.includes("busy");
}, null, { timeout: 180000 });
result.steps.push("scan finished");
result.statusText = await page.$eval("#status", e => e.textContent);
result.guesses = await page.$$eval("#guesses button", bs => bs.map(b => b.textContent.trim()));
await page.screenshot({ path: "screenshot-after-scan.png", fullPage: true });
// add to log so the CSV-export/history flows run? keep minimal: record estimate visible
result.estimateVisible = await page.$eval("#estimate", e => !e.hidden).catch(() => null);
result.estimateText = await page.$eval("#estimate", e => e.textContent.trim().slice(0, 300)).catch(() => null);
phase = "after-scan-idle";
await page.waitForTimeout(4000);
await ctx.close(); await browser.close();
// sanitise HAR cookies
const har = JSON.parse(fs.readFileSync("har/plate-estimate-live.har", "utf8"));
let cookies = 0;
for (const e of har.log.entries) { cookies += (e.request.cookies || []).length + (e.response.cookies || []).length; e.request.cookies = []; e.response.cookies = [];
  e.request.headers = (e.request.headers || []).filter(h => !/^(cookie|authorization)$/i.test(h.name));
  e.response.headers = (e.response.headers || []).filter(h => !/^set-cookie$/i.test(h.name)); }
fs.writeFileSync("har/plate-estimate-live.har", JSON.stringify(har, null, 1));
result.harEntries = har.log.entries.length; result.cookiesStripped = cookies;
result.cdpRequests = log; result.pageRequests = pageLog; result.websockets = events.websockets; result.beacons = events.beacons;
fs.writeFileSync("requests.json", JSON.stringify(result, null, 1));
console.log(JSON.stringify({ status: result.statusText, guesses: result.guesses, n: log.length, ws: events.websockets.length, har: result.harEntries, cookies }, null, 1));
