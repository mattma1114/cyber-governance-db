import originals from "../client/src/lib/original-word-files.json";
import { alternativeSource } from "./public-sources";

interface ReadingEntry {
  id: number;
  title: string;
  abstract: string | null;
  sourceUrl: string | null;
  reading: { label: string; text: string; url?: string };
}

function escapeHtml(value: string | null) {
  const escaped: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return (value ?? "").replace(/[&<>"']/g, char => escaped[char]);
}

export function publicCaseHtml(template: string, entry: ReadingEntry) {
  const title = escapeHtml(entry.title);
  const files: Record<string, { digest: string; filename: string }> = originals.cases;
  const file = files[entry.id];
  const word = file ? `<p><a href="/originals/${file.digest}.docx" download="${escapeHtml(file.filename)}">下载 Word 原件</a></p>` : "";
  const alt = alternativeSource(entry.sourceUrl);
  const url = entry.reading.url ?? alt?.url ?? entry.sourceUrl;
  const source = url && /^https?:\/\//i.test(url)
    ? `<p><a href="${escapeHtml(url)}" rel="noreferrer">${escapeHtml(entry.reading.url ? "查看官方文书" : alt?.label ?? "查看原文")}</a></p>` : "";
  const content = `<main lang="zh-CN" style="max-width:60rem;margin:2rem auto;padding:1rem;overflow-wrap:anywhere"><a href="/cases">返回内容列表</a><h1>${title}</h1>${word}<p>${escapeHtml(entry.abstract)}</p><h2>${escapeHtml(entry.reading.label)}</h2>${source}<div style="white-space:pre-wrap">${escapeHtml(entry.reading.text)}</div></main>`;
  const state = JSON.stringify(entry).replace(/</g, "\\u003c");
  return template.replace(/<title>[^<]*<\/title>/, () => `<title>${title} · 互联网平台治理数据库</title>`)
    .replace(/<div id="root"><\/div>/, () => `<script id="public-case-data" type="application/json">${state}</script><div id="public-case-first-read">${content}</div><div id="root" hidden></div>`);
}
