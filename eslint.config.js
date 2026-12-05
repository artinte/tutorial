import globals from "globals";

const browserLibraries = {
    Chart: "readonly",
    CodeMirror: "readonly",
    MathJax: "readonly",
    Prism: "readonly",
    Split: "readonly",
    anime: "readonly",
    hljs: "readonly",
    katex: "readonly",
    loadPyodide: "readonly",
    marked: "readonly",
    mermaid: "readonly",
    pyodide: "readonly"
};

export default [
    {
        ignores: [
            "**/node_modules/**",
            "**/.git/**",
            "dist/**",
            "coverage/**"
        ]
    },
    {
        files: ["js/**/*.js", "scripts/**/*.mjs"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.browser,
                ...globals.node,
                ...browserLibraries
            }
        },
        rules: {
            "no-undef": "error"
        }
    }
];
