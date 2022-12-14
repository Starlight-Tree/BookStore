require('dotenv').config({
  path: '.env',
});

const { setHeadlessWhen, setCommonPlugins } = require('@codeceptjs/configure');
setHeadlessWhen(process.env.HEADLESS);
setCommonPlugins();

/** @type {CodeceptJS.MainConfig} */
exports.config = {
  tests: 'tests/**/*_test.js',
  output: './output',
  helpers: {
    ...require('./config/puppeteer.js'),
  },
  include: {
    I: './steps_file.js',
    ...require('./config/fragments.js'),
    ...require('./config/pages.js'),
    ...require('./config/account.js'),
  },
  name: 'study-codeceptjs-froidale',
  translation: 'ja-JP',
};
