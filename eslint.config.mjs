import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  // Components copied from React Bits keep their upstream code, which
  // mirrors props into refs during render by design.
  {
    files: ["components/reactbits/**"],
    rules: { "react-hooks/refs": "off", "react-hooks/set-state-in-effect": "off" },
  },
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generated: Payload types, migrations and admin import map.
    "cms/payload-types.ts",
    "cms/migrations/**",
    "app/(payload)/admin/importMap.js",
  ]),
]);

export default eslintConfig;
