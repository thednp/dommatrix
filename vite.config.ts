import { defineConfig } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";
import pkg from "./package.json" with { type: "JSON" };

const year = new Date().getFullYear();
const publishYear = 2020;
const years = year > publishYear ? `${publishYear}-${year}` : `${year}`;
const banner = `/*!
* @thednp/dommatrix v${pkg.version} (${pkg.homepage})
* Copyright ${years} © ${pkg.author}
* Licensed under MIT (https://github.com/thednp/dommatrix/blob/master/LICENSE)
*/`;
const miniBanner = `/*! @thednp/dommatrix v${pkg.version} | ${pkg.author} © ${year} | ${pkg.license}-License */`;

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: ["test/**", "docs/**", "dist/**", "scripts/**"],
  },
  test: {
    globals: true,
    coverage: {
      provider: "istanbul",
      reporter: ["html", "text", "lcov"],
      enabled: true,
      include: ["src/index.ts"],
    },
    browser: {
      enabled: true,
      provider: playwright({}),
      instances: [{ browser: "chromium" }],
      ui: false,
      headless: true,
    },
  },
  pack: {
    entry: { dommatrix: "src/index.ts" },
    format: {
      es: { platform: "neutral", target: "esnext" },
      cjs: { dts: false, platform: "node" },
      umd: { dts: false, minify: true, platform: "browser" },
    },
    globalName: "CSSMatrix",
    sourcemap: true,
    target: "esnext",
    dts: true,
    outExtensions: ({ format }) => (format === "es" ? { js: ".mjs", dts: ".d.ts" } : undefined),
    outputOptions: (options, format) =>
      format === "umd"
        ? {
            ...options,
            entryFileNames: "[name].js",
            chunkFileNames: "[name].js",
            banner: miniBanner,
            comments: false,
          }
        : {
            ...options,
            banner: banner,
            comments: { jsdoc: true, annotation: false },
          },
  },
});
