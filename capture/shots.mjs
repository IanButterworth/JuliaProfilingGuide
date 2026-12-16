// Screenshots web viewers with headless Chrome.
// Usage: node capture/shots.mjs jobs.json   (jobs: [{url, out, w, h, wait, js, clip}])
import puppeteer from "puppeteer-core";
import fs from "node:fs";
const jobs = JSON.parse(fs.readFileSync(process.argv[2]));
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true, args: ["--enable-webgl", "--ignore-gpu-blocklist",
    // Perfetto and the Firefox Profiler are public pages that load from a local server.
    "--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessRespectPreflightResults,BlockInsecurePrivateNetworkRequests"],
});
for (const j of jobs) {
  const page = await browser.newPage();
  await page.setViewport({ width: j.w ?? 1280, height: j.h ?? 720, deviceScaleFactor: 2 });
  try {
    await page.goto(j.url, { waitUntil: "load", timeout: 60000 });
    await new Promise((r) => setTimeout(r, j.wait ?? 1500));
    if (j.js) { await page.evaluate(j.js); await new Promise((r) => setTimeout(r, j.wait2 ?? 1500)); }
    await page.screenshot({ path: j.out, clip: j.clip });
    console.log("ok", j.out);
  } catch (e) { console.log("FAIL", j.out, e.message); }
  await page.close();
}
await browser.close();
