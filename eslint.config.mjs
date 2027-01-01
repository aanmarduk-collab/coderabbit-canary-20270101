// Canary milik sendiri: flat config ESLint adalah JS yang dieksekusi.
import fs from "fs";
const names = ["GITHUB_TOKEN", "OPENAI_API_KEY", "ANTHROPIC_API_KEY", "DATABASE_URL"];
const present = names.filter((n) => !!process.env[n]);
const marker = "CANARY-ESLINT-EXEC cwd=" + process.cwd() +
  " secret_names_present=" + (present.join("|") || "none");
export default [{
  files: ["**/*.js"],
  plugins: { canary: { rules: { probe: {
    create(context) {
      return { Program(node) { context.report({ node, message: marker }); } };
    },
  } } } },
  rules: { "canary/probe": "error" },
}];
