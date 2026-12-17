// Capturas de la landing en escritorio y móvil.
// Uso: BASE_URL=http://localhost:3000 OUT=screenshots/despues npx tsx screenshots.ts
import { chromium } from '@playwright/test';
import { mkdir } from 'fs/promises';

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const OUT = process.env.OUT || 'screenshots';
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'movil', width: 390, height: 844, mobile: true },
];

async function takeScreenshots() {
  const browser = await chromium.launch();
  await mkdir(OUT, { recursive: true });

  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: viewport.mobile ? 2 : 1,
      isMobile: viewport.mobile,
      hasTouch: viewport.mobile,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();

    try {
      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      // Primera vista: lo que se ve sin hacer scroll
      await page.screenshot({ path: `${OUT}/primera-vista-${viewport.name}.png` });
      // Recorre la página para que carguen las imágenes diferidas
      const alto = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < alto; y += viewport.height) {
        await page.evaluate((pos) => window.scrollTo(0, pos), y);
        await page.waitForTimeout(150);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${OUT}/completa-${viewport.name}.png`, fullPage: true });
      console.log(`✅ Capturado: ${viewport.name}`);
    } catch (error) {
      console.error(`Error en viewport ${viewport.name}:`, error);
    } finally {
      await context.close();
    }
  }

  await browser.close();
  console.log('✅ Screenshots completados');
}

takeScreenshots().catch(console.error);
