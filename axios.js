const puppeteer = require('puppeteer');
const axios = require('ax')

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  // Go to the referer page first (Cloudflare may issue challenge here)
  await page.goto('https://growjo.com/industry/Tech_Services/2', { waitUntil: 'networkidle2' });

  // Now call the API directly from within the browser context
  const apiResponse = await page.evaluate(async () => {
    const res = await fetch('https://growjo.com/api/companies/industry?order=asc&orderBy=estimated_revenues&offset=100&rowsPerPage=100&industry=Tech+Services', {
      headers: {
        'accept': 'application/json, text/plain, */*',
        'auth': 'Basic Z3Jvd2pvQXBpVXNlcjpqazYhNVo5UHViQi5Idlo='
      }
    });
    console.log(res)
    // return await res.json();
    return res
  });

  console.log(JSON.stringify(apiResponse, null, 2));

  await browser.close();
})();
