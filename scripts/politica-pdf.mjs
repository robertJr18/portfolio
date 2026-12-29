// Crea en public/ los PDF de la política a partir de /privacidad: npm run pdf
import { chromium } from "@playwright/test";
import { createServer } from "vite";

const server = await createServer({ server: { port: 4320 }, logLevel: "error" });
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [lang, file] of [["es", "politica-de-datos"], ["en", "data-policy"]]) {
    const page = await browser.newPage();
    await page.goto(`${server.resolvedUrls.local[0]}privacidad`);
    if (lang === "en") await page.getByRole("button", { name: "Switch to English" }).click();
    await page.locator(`html[lang="${lang}"]`).waitFor();
    await page.locator(".policy").waitFor();
    const path = `public/${file}.pdf`;
    await page.pdf({
      path,
      preferCSSPageSize: true,
      tagged: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: '<p style="width:100%;text-align:center;font:9px Cambria,serif;color:#555"><span class="pageNumber"></span> / <span class="totalPages"></span></p>',
    });
    console.log(path);
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
