const { setHeadlessWhen, setCommonPlugins } = require("@codeceptjs/configure");
// turn on headless mode when running with HEADLESS=true environment variable
// export HEADLESS=true && npx codeceptjs run
setHeadlessWhen(process.env.HEADLESS);

// enable all common plugins https://github.com/codeceptjs/configure#setcommonplugins
setCommonPlugins();

/** @type {CodeceptJS.MainConfig} */
exports.config = {
  tests: "./src/**/*_test.js",
  output: "./output",
  helpers: {
    Puppeteer: {
      url: "http://ec2-35-76-37-15.ap-northeast-1.compute.amazonaws.com/",
      basicAuth: {
        username: "admin",
        password: "admin",
      },
      host: "chrome",
      chrome: {
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      },
      show: true,
      windowSize: "1200x900",
    },
  },
  include: {
    I: "./steps_file.js",
    topPage: "./pages/topPage.js",
    exampleTopPage: "./pages/exampleTopPage.js",
  },
  name: "bookstore-e2e",
  translation: "ja-JP",
};
