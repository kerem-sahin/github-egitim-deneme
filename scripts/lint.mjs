// Markdown dosyalarında satır sonu boşluğu ve sekme karakteri arar.
import { readdirSync, readFileSync } from "node:fs";

const files = readdirSync(".").filter((f) => f.endsWith(".md"));
let errors = 0;
for (const file of files) {
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    if (/[ \t]+$/.test(line)) {
      console.error(`${file}:${i + 1}  satır sonunda boşluk var`);
      errors++;
    }
    if (line.includes("\t")) {
      console.error(`${file}:${i + 1}  sekme karakteri var, boşluk kullan`);
      errors++;
    }
  });
}
if (errors > 0) {
  console.error(`\n${errors} lint hatası`);
  process.exit(1);
}
console.log(`lint: ${files.length} dosya temiz`);
