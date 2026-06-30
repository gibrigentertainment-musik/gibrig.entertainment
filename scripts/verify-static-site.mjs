import { access, readFile } from "node:fs/promises";

const requiredFiles = ["public/index.html", "public/styles.css"];

await Promise.all(requiredFiles.map((file) => access(file)));

const html = await readFile("public/index.html", "utf8");

if (!html.includes('<link rel="stylesheet" href="/styles.css">')) {
  throw new Error("public/index.html must reference /styles.css");
}

console.log("Static site files are ready.");
