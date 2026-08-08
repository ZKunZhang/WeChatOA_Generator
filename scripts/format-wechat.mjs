#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const [, , inputArg, outputArg] = process.argv;
if (!inputArg) {
  console.error("Usage: node scripts/format-wechat.mjs <article.md> [preview.html]");
  process.exit(1);
}

const input = path.resolve(inputArg);
const output = path.resolve(outputArg || input.replace(/\.md$/i, ".html"));
if (!fs.existsSync(input)) {
  console.error(`找不到 Markdown 文件：${input}`);
  console.error("请把示例中的“文章.md”替换为真实文件路径；路径包含空格时请加引号。");
  process.exit(1);
}
let markdown = fs.readFileSync(input, "utf8").replace(/\r\n/g, "\n");

if (markdown.startsWith("---\n")) {
  const end = markdown.indexOf("\n---\n", 4);
  if (end !== -1) markdown = markdown.slice(end + 5);
}

const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

const inline = (value) => escapeHtml(value)
  .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) =>
    `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" style="display:block;width:100%;height:auto;margin:24px auto 8px;border-radius:8px;" />`)
  .replace(/\*\*([^*]+)\*\*/g, '<strong style="color:#8a4b35;font-weight:700;">$1</strong>');

const blocks = [];
let paragraph = [];
const flush = () => {
  if (!paragraph.length) return;
  blocks.push(`<p style="margin:0 0 18px;font-size:17px;line-height:1.95;color:#3f3a36;letter-spacing:.04em;text-align:justify;">${inline(paragraph.join(" "))}</p>`);
  paragraph = [];
};

for (const rawLine of markdown.split("\n")) {
  const line = rawLine.trim();
  if (!line) {
    flush();
    continue;
  }
  if (line === "---") {
    flush();
    blocks.push('<div style="width:42px;height:1px;background:#c8a98e;margin:32px auto;"></div>');
  } else if (line.startsWith("# ")) {
    flush();
    blocks.push(`<h1 style="margin:8px 0 24px;font-size:25px;line-height:1.5;color:#2f2925;font-weight:700;text-align:left;">${inline(line.slice(2))}</h1>`);
  } else if (line.startsWith("## ")) {
    flush();
    blocks.push(`<h2 style="margin:36px 0 18px;padding-left:12px;border-left:4px solid #b8795f;font-size:21px;line-height:1.55;color:#5c3b2f;font-weight:700;">${inline(line.slice(3))}</h2>`);
  } else if (/^###\s+/.test(line)) {
    flush();
    blocks.push(`<h3 style="margin:26px 0 12px;font-size:18px;line-height:1.6;color:#6f4b3d;font-weight:700;">${inline(line.replace(/^###\s+/, ""))}</h3>`);
  } else if (/^!\[[^\]]*\]\([^)]+\)$/.test(line)) {
    flush();
    blocks.push(`<figure style="margin:26px 0;">${inline(line)}</figure>`);
  } else if (line.startsWith("> ")) {
    flush();
    blocks.push(`<blockquote style="margin:24px 0;padding:18px 20px;background:#f7f1ec;border-radius:8px;color:#765343;font-size:17px;line-height:1.9;">${inline(line.slice(2))}</blockquote>`);
  } else {
    paragraph.push(line);
  }
}
flush();

const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>岁月家事</title></head>
<body style="margin:0;background:#ffffff;">
  <main style="box-sizing:border-box;max-width:720px;margin:0 auto;padding:34px 26px 48px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;">
    ${blocks.join("\n    ")}
  </main>
</body></html>\n`;

fs.writeFileSync(output, html);
console.log(output);
