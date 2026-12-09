const playwright = require("@playwright/test");

async function checkBrowsers(engines) {
  for (const engine of engines) {
    const browser = await playwright[engine].launch();
    await browser.close();
  }
}

checkBrowsers(process.argv.slice(2)).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
