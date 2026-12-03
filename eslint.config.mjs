import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // House rule: plain hyphens only - no en/em dashes in strings or JSX text.
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...["Literal[value=/[\\u2013\\u2014]/]", "JSXText[value=/[\\u2013\\u2014]/]", "TemplateElement[value.raw=/[\\u2013\\u2014]/]"].map(
          (selector) => ({
            selector,
            message: "Use a plain hyphen (-), not an en/em dash.",
          }),
        ),
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Studio is its own workspace with its own toolchain and build output.
    "studio/**",
  ]),
]);

export default eslintConfig;
