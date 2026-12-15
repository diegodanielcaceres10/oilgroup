// @ts-check
const eslint = require("@eslint/js");
const { defineConfig } = require("eslint/config");
const tseslint = require("typescript-eslint");
const angular = require("angular-eslint");
const fs = require("node:fs");
const path = require("node:path");

// Baseline: rules that still have violations are reported as warnings. The lint
// target fails when the total number of warnings grows (see "maxWarnings" in
// angular.json). Promote a rule to "error" once its violations are fixed, and
// lower "maxWarnings" accordingly.
const baselineTs = {
  "@typescript-eslint/no-explicit-any": "warn",
  "no-self-assign": "warn",
  "no-empty": "warn",
  "@angular-eslint/prefer-inject": "warn",
  "@angular-eslint/prefer-standalone": "warn",
  "@angular-eslint/prefer-on-push-component-change-detection": "warn",
};

const baselineTemplate = {
  "@angular-eslint/template/eqeqeq": "warn",
  "@angular-eslint/template/click-events-have-key-events": "warn",
  "@angular-eslint/template/interactive-supports-focus": "warn",
  "@angular-eslint/template/label-has-associated-control": "warn",
  "@angular-eslint/template/elements-content": "warn",
};

const appDir = path.join(__dirname, "src/app");

const listFolders = (relativeDir) => {
  const absoluteDir = path.join(appDir, relativeDir);
  if (!fs.existsSync(absoluteDir)) {
    return [];
  }
  return fs
    .readdirSync(absoluteDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
};

// Import boundaries: features -> core, shared and data; data -> core; shared ->
// core; core depends on none of them. A feature never imports another feature. The legacy folder names (_shared, utils, login, panel/*) stay listed
// until the feature-based structure (core, shared, features) is in place.
const legacySharedFolders = ["_shared", "utils"];
const sharedFolders = ["shared", ...legacySharedFolders];
const featureRoots = [
  { name: "login", dir: "login" },
  ...listFolders("panel").map((name) => ({ name, dir: `panel/${name}` })),
  ...listFolders("features").map((name) => ({ name, dir: `features/${name}` })),
];
const featureNames = featureRoots.map((feature) => feature.name);

const restrictImportsOf = (folders, message) => ({
  rules: {
    "no-restricted-imports": [
      "error",
      { patterns: [{ group: [...new Set(folders)].map((folder) => `**/${folder}/**`), message }] },
    ],
  },
});

const boundaryRules = [
  {
    files: ["src/app/core/**/*.ts"],
    ...restrictImportsOf(
      [...sharedFolders, "data", "features", ...featureNames],
      "core must not import from shared, data or features.",
    ),
  },
  {
    files: ["src/app/shared/**/*.ts"],
    ...restrictImportsOf(
      ["data", "features", ...featureNames],
      "shared must not import from data or features.",
    ),
  },
  {
    files: legacySharedFolders.map((folder) => `src/app/${folder}/**/*.ts`),
    ...restrictImportsOf(
      ["features", ...featureNames],
      "shared must not import from features.",
    ),
  },
  {
    files: ["src/app/data/**/*.ts"],
    ...restrictImportsOf(
      [...sharedFolders, "features", ...featureNames],
      "data may only import from core and from other data files.",
    ),
  },
  ...featureRoots.map((feature) => ({
    files: [`src/app/${feature.dir}/**/*.ts`],
    ...restrictImportsOf(
      featureNames.filter((name) => name !== feature.name),
      "A feature must not import from another feature.",
    ),
  })),
];

module.exports = defineConfig([
  {
    files: ["**/*.ts"],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      "@angular-eslint/directive-selector": [
        "error",
        {
          type: "attribute",
          prefix: "app",
          style: "camelCase",
        },
      ],
      "@angular-eslint/component-selector": [
        "error",
        {
          type: "element",
          prefix: "app",
          style: "kebab-case",
        },
      ],
      ...baselineTs,
    },
  },
  ...boundaryRules,
  {
    files: ["**/*.html"],
    extends: [
      angular.configs.templateRecommended,
      angular.configs.templateAccessibility,
    ],
    rules: {
      ...baselineTemplate,
    },
  },
]);
