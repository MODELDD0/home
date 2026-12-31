#!/usr/bin/env node
/**
 * demo-quick-helper (v1.0.0)
 * 示范小文件：校验并格式化 JSON 配置文件，同时自动生成 .bak 备份。
 * 用法：node demo-helper.js <config.json 路径>
 */

const fs = require("fs");
const path = require("path");

const target = process.argv[2];
if (!target) {
  console.error("用法: node demo-helper.js <config.json 路径>");
  process.exit(1);
}

const fullPath = path.resolve(target);
const raw = fs.readFileSync(fullPath, "utf8");

try {
  const parsed = JSON.parse(raw);
  const backupPath = `${fullPath}.bak`;
  fs.writeFileSync(backupPath, raw, "utf8");
  fs.writeFileSync(fullPath, JSON.stringify(parsed, null, 2) + "\n", "utf8");
  console.log(`[OK] 校验通过并已格式化：${fullPath}`);
  console.log(`[OK] 原文件已备份至：${backupPath}`);
} catch (err) {
  console.error(`[ERROR] JSON 格式有误：${err.message}`);
  process.exit(1);
}
