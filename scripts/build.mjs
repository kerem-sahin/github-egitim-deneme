// README.md'den basit bir dist/index.html üretir.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const readme = readFileSync("README.md", "utf8");
const escaped = readme.replace(/&/g, "&amp;").replace(/</g, "&lt;");
mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", `<!doctype html><meta charset="utf-8"><pre>${escaped}</pre>\n`);
console.log("build: dist/index.html yazıldı");
