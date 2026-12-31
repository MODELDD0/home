# Arena Fix 帧率 / 分辨率补丁（v0.1.12）

> 帧率与分辨率补丁，**已扩展兼容多个 `gdxg.dll` 版本**。

---

## 文件信息

| 项目 | 内容 |
| :--- | :--- |
| **压缩包直链** | [`gd-arena-fix-0.1.12-binary.zip`](./gd-arena-fix-0.1.12-binary.zip) |
| **大小** | 1.13 MB (`1,184,477` 字节) |
| **压缩包 SHA-256** | `3E4899C2197EA8AECB4C8A7B7ACAF0FD37DFFC7DDAA9907CAC2E5827210E2245` |
| **包内文件列表** | `gd-arena-fix.dll`、`gd-arena-fix.ini`、`gd-arena-config.exe` |

---

## 备注与自查提示

- **说明**：用于调整游戏帧率与分辨率，此版本已扩展兼容多个 `gdxg.dll`（与 [`omnimix-hs补丁.zip`](../omnimix-handsync-patch/README.md) 内附带的修改版 `gd-arena-fix.dll` 注意区分，覆盖前先备份原文件）。
- **压缩包校验提醒**：归档检查时发现该 `.zip` 内部 `gd-arena-fix.dll` 的 ZIP 本地头与中央目录记录的解压后长度不一致（`1,238,528` vs `1,329,152` 字节，某些严格解压器可能会报错）。本仓库保持原文件未作改动，建议抽空用 7-Zip / WinRAR 验证能否正常解压，如有需要可以重新打包后再覆盖更新。

---

[← 返回 GITADORA 汇总](../README.md) | [← 返回仓库首页](../../README.md)
