module.exports = {
  env: {
    es6: true,
    node: true,
    "codeceptjs/codeceptjs": true,
  },
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  plugins: ["codeceptjs"],
  extends: ["eslint:recommended", "plugin:codeceptjs/recommended", "prettier"],
  globals: {
    __: true,
  },
};
