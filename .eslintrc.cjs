module.exports = {
  root: true,
  env: {
    node: true,
    es2022: true,
  },
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
  },
  overrides: [
    {
      files: ["cypress/**/*.js"],
      plugins: ["cypress"],
      extends: ["plugin:cypress/recommended"],
      env: { "cypress/globals": true },
    },
    {
      files: ["playwright/**/*.js"],
      plugins: ["playwright"],
      extends: ["plugin:playwright/recommended"],
    },
  ],
  rules: {
    "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    "no-console": "warn",
  },
};
