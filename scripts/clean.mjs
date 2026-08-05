import { rm } from "node:fs/promises";
import { resolve } from "node:path";

const generated = [
  "accounts.js",
  "config.js",
  "dateParser.js",
  "imap.js",
  "index.js",
  "promptPreprocessor.js",
  "searchCriteria.js",
  "smtp.js",
  "toolsProvider.js",
  "__tests__",
];

await Promise.all(
  generated.map((entry) => rm(resolve(process.cwd(), entry), { recursive: true, force: true })),
);
