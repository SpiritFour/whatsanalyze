const playwright = require("@playwright/test");

async function checkBrowser(engine) {
  const browser = await playwright[engine].launch();
  await browser.close();
}

checkBrowser(process.argv[2]).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
