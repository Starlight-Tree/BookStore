const basicAuth =
  process.env.PUPPETEER_BASIC_AUTH_USERNAME &&
  process.env.PUPPETEER_BASIC_AUTH_PASSWORD
    ? {
        basicAuth: {
          username: process.env.PUPPETEER_BASIC_AUTH_USERNAME,
          password: process.env.PUPPETEER_BASIC_AUTH_PASSWORD,
        },
      }
    : {};

const executablePath = process.env.PUPPETEER_EXECUTABLE_PATH
  ? {
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH,
    }
  : {};

module.exports = {
  Puppeteer: {
    url: process.env.PUPPETEER_BASE_URL ?? 'http://localhost',
    ...basicAuth,
    show: process.env.PUPPETEER_SHOW_BROWSER ?? true,
    windowSize: '1200x900',
    host: 'chrome',
    chrome: {
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    },
    ...executablePath,
  },
};
