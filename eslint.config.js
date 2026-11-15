import { defineConfig } from "eslint/config";
import globals from "globals";
import js from "@eslint/js";

export default defineConfig([
    {
        files: ["**/*.js"],
        ignores: ["src/xhtm.js"],
        languageOptions: {
            globals: {
                ...globals.browser,
                Bun: "readonly"
            }
        },
        plugins: {
            js,
        },
        extends: ["js/recommended"],
        rules: {
            "indent": ["error", 4],
            "no-empty": ["error", {"allowEmptyCatch": true}],
            "no-unused-vars": [
                "error",
                {
                    "args": "all",
                    "argsIgnorePattern": "^_",
                    "caughtErrors": "all",
                    "caughtErrorsIgnorePattern": "^_",
                    "destructuredArrayIgnorePattern": "^_",
                    "varsIgnorePattern": "^_",
                    "ignoreRestSiblings": true
                }
            ],
            "no-undef": "warn",
        },
    },
]);
