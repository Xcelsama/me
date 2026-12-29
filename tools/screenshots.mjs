// Optional development helper. Run from the repository root with Node and Playwright.
// Captures go to a scratch directory so a failed deployment never replaces a good shot.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(tmpdir(), "xcelsama-screenshots");
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
});
const shots = [
  ["atlas", "https://3datlas.online/", "Absolute Anatomy"],
  ["ckf", "https://ckf-farina-swallow.vercel.app/", "CHITU-KA FOODS"],
  ["gallery", "https://excels-gallery.vercel.app/gallery", "Gallery"],
  ["mypai", "https://mypai-web.vercel.app/", "mypai"],
  ["open", "https://any-file-opener-ten.vercel.app/", "AnyFile"],
];
try {
  for (const [name, url, title] of shots) {
    const page = await browser.newPage({
      viewport: name === "open" ? { width: 1200, height: 800 } : { width: 1280, height: 870 },
      reducedMotion: "reduce",
    });
    try {
      const result = await page.goto(url, { waitUntil: "domcontentloaded" });
      if (!result?.ok() || !(await page.title()).includes(title)) {
        throw new Error("Unexpected page or failed request");
      }
      if (name === "open") {
        const file = fileURLToPath(new URL("../images/edits/landscape-edit.webp", import.meta.url));
        await page.locator('input[type="file"]').first().setInputFiles(file);
        await page.getByText("landscape-edit.webp", { exact: true }).first().waitFor();
      }
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(2800);
      await page.screenshot({ path: join(out, name + ".png") });
    } catch (error) {
      console.warn(name, error.message);
      process.exitCode = 1;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log("Review captures in", out);
