// eslint-plugin-import pas compatible avec ESLINT 9.X, rester en 8.X
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import eslintComments from "eslint-plugin-eslint-comments";
import jest from "eslint-plugin-jest";
import tsdoc from "eslint-plugin-tsdoc";
import promise from "eslint-plugin-promise";
import unicorn from "eslint-plugin-unicorn";
import globals from "globals";
import tsParser from "@typescript-eslint/parser";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default [...compat.extends(
    "airbnb-base",
    "airbnb-typescript/base",
    "plugin:@typescript-eslint/recommended",
    "plugin:@typescript-eslint/recommended-requiring-type-checking",
    "plugin:eslint-comments/recommended",
    "plugin:jest/recommended",
    "plugin:promise/recommended",
    "plugin:unicorn/recommended",
    "plugin:prettier/recommended",
), {
    plugins: {
        "@typescript-eslint": typescriptEslint,
        "eslint-comments": eslintComments,
        tsdoc,
        jest,
        promise,
        unicorn,
    },

    languageOptions: {
        globals: {
            ...globals.node,
            ...globals.browser,
            ...globals.jest,
        },

        parser: tsParser,
        ecmaVersion: 5,
        sourceType: "commonjs",

        parserOptions: {
            project: "./tsconfig.eslint.json",
        },
    },

    ignores: [ "src/**/*.js", "docs/**/*" ],


    rules: {
        "endOfLine": "lf",
        "no-prototype-builtins": "off",
        "import/prefer-default-export": "off",
        "import/no-default-export": "error",
        "react/destructuring-assignment": "off",
        "react/jsx-filename-extension": "off",

        "no-use-before-define": ["error", {
            functions: false,
            classes: true,
            variables: true,
        }],

        "@typescript-eslint/explicit-function-return-type": "off",

        "@typescript-eslint/no-use-before-define": ["error", {
            functions: false,
            classes: true,
            variables: true,
            typedefs: true,
        }],

        "unicorn/filename-case": [
            "error",
            {
                "cases": {
                    "camelCase": false,
                    "pascalCase": true,
                    "snakeCase": false,
                    "kebabCase": false
                }
            }
        ],

        "unicorn/prevent-abbreviations": "off",
        "unicorn/no-array-for-each": "off",
        "import/no-extraneous-dependencies": "off",

        // My own
        //"prettier/prettier": ["error", { "singleQuote": true }],
        "tsdoc/syntax": "warn",
        "no-console": "off",
        "@typescript-eslint/no-misused-promises": "off",
        "@typescript-eslint/unbound-method": "off",
        "no-underscore-dangle":  ["error", { "allow": ["_id"] }]
        //"unicorn/prefer-module": "off",
        //"import/no-amd": "off",
        //"import/no-named-as-default": "off",
        //"import/newline-after-import": "off",
    },
}];
