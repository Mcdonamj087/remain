import { fileURLToPath } from "node:url"
import react from "@eslint-react/eslint-plugin"
import js from "@eslint/js"
import next from "@next/eslint-plugin-next"
import { defineConfig, globalIgnores } from "eslint/config"
import globals from "globals"
import tseslint from "typescript-eslint"

// The Next 15 declarations widen the preset's severity literals to string.
const nextRules = {
  ...next.configs.recommended.rules,
  ...next.configs["core-web-vitals"].rules
} as Record<string, "off" | "warn" | "error">

export default defineConfig(
  globalIgnores([
    "**/.expo/",
    "**/.next/",
    "**/.turbo/",
    "**/dist/",
    "**/coverage/",
    "**/next-env.d.ts",
    "apps/mobile/android/",
    "apps/mobile/ios/",
    "outputs/"
  ]),
  { plugins: { "@next/next": { rules: next.rules } } },
  {
    files: ["**/*.{js,cjs,mjs,jsx,ts,tsx,mts}"],
    extends: [js.configs.recommended],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } }
  },
  {
    files: ["**/*.{ts,tsx,mts}"],
    extends: [tseslint.configs.recommended],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^\\.{1,2}/",
              message:
                "Use @/ for imports within an app or a package name for shared code."
            }
          ]
        }
      ]
    }
  },
  {
    files: ["**/*.config.ts", "**/*.test.{ts,mts}"],
    languageOptions: { globals: globals.nodeBuiltin }
  },
  {
    files: ["apps/**/*.{jsx,tsx}", "packages/ui/**/*.{jsx,tsx}"],
    extends: [react.configs.x, react.configs.jsx],
    rules: {
      "@eslint-react/exhaustive-deps": "error",
      "@eslint-react/no-context-provider": "off",
      "@eslint-react/no-use-context": "off"
    }
  },
  {
    files: ["apps/web/src/**/*.{ts,tsx}"],
    languageOptions: { globals: globals.browser },
    settings: {
      next: { rootDir: fileURLToPath(new URL("./apps/web/", import.meta.url)) }
    },
    rules: nextRules
  }
)
