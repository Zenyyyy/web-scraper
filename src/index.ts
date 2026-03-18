import puppeteer from 'puppeteer';

async function scrapingRam() {
  const browser = await puppeteer.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

  const url = "https://www.amazon.fr/Corsair-Vengeance-32GB-2x16GB-3200MHz/dp/B07RW6Z692";

  await page.goto(url, { waitUntil: 'networkidle2' });

  // Accepter les cookies
  try {
    await page.waitForSelector('#sp-cc-accept', { timeout: 3000 });
    await page.click('#sp-cc-accept');
    console.log("Cookies acceptés !");
    await new Promise(resolve => setTimeout(resolve, 2000));// attendre que la page se recharge
  } catch (e) {
    console.log("Pas de popup cookies détecté, on continue...");
  }

  // Récupérer le prix
  try {
    await page.waitForSelector('.a-offscreen', { timeout: 5000 });
    const prix = await page.$eval('.a-offscreen', el => el.textContent ?? 'non trouvé');
    console.log(`Le prix trouvé est : ${prix}`);
  } catch (e) {
    console.log("Prix non trouvé, prend un screenshot pour vérifier");
    await page.screenshot({ path: 'screenshot.png' });
  }

  await browser.close();
}

scrapingRam();