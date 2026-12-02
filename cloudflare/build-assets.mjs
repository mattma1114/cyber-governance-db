import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const output = "dist/public";
const source = "https://cybergov-archive.netlify.app";
const index = JSON.parse(await readFile("client/src/lib/original-word-files.json", "utf8"));
const files = new Map();
for (const entries of Object.values(index)) {
  for (const { digest } of Object.values(entries)) {
    if (!/^[a-f0-9]{64}$/.test(digest)) throw new Error("Invalid Word file digest");
    files.set("originals/" + digest + ".docx", digest);
  }
}
files.set("word-compatible/0aa79732e3ee2c0f608cc456b13c435ba036a48c7129b38170b83c0027e9fce3.docx",
  "d2ad4c65da9d58242764509e15bf19b61b5daca91df02f6e14c927e1827db396");
files.set("word-compatible/b9f07753787762369a12d5d54fad72724e58bedc949ae965d850b2f49935f6aa.docx",
  "b5e38c0ee6b5e602db55dfd15ebf5f5e7f07ff8e1395058ab1b27f85427a24a6");

const digestOf = bytes => createHash("sha256").update(bytes).digest("hex");
for (const dir of ["originals", "word-compatible"]) await mkdir(join(output, dir), { recursive: true });
const queue = files.entries();
async function copyFiles() {
  for (const [path, expected] of queue) {
    const target = join(output, path);
    const local = await readFile(target).catch(error => {
      if (error.code !== "ENOENT") throw error;
    });
    if (local && digestOf(local) === expected) continue;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await fetch(source + "/" + path, { signal: AbortSignal.timeout(30000) });
        if (!response.ok) throw new Error("HTTP " + response.status);
        const bytes = Buffer.from(await response.arrayBuffer());
        if (digestOf(bytes) !== expected) throw new Error("SHA-256 mismatch");
        await writeFile(target, bytes);
        break;
      } catch (error) {
        if (attempt === 3) throw new Error(path + ": " + error.message);
        await new Promise(resolve => setTimeout(resolve, attempt * 1000));
      }
    }
  }
}
await Promise.all(Array.from({ length: 6 }, copyFiles));
console.log("Verified " + files.size + " Word files.");
