# GF Play Speed 倍速补丁（`gf-play-speed.dll`，`v19`）

> GuitarFreaks 播放倍速调节插件（支持 `0.70x ~ 1.50x`，步进 `0.05x`，进程生命周期生效），带音频变速缓存与 `GDBpmSlotV1` 联动支持。

---

## 文件信息

| 项目 | 内容 |
| :--- | :--- |
| **文件直链** | [`gf-play-speed.dll`](./gf-play-speed.dll) |
| **大小** | 0.67 MB (`698,880` 字节) |
| **SHA-256** | `55709AE873C94FC0A77ED204529D03BD929589D8EBE597FF56A7035F3C20C699` |
| **内部版本标识** | `v19 page 4 GF 0.70x-1.50x, 0.05x steps; confirmation-only preparation; process-lifetime` |

---

## 使用与更新备注

- **存放位置**：将 `gf-play-speed.dll` 放入游戏目录的 `modules/` 文件夹下。
- **加载方式**：在 Spice 启动命令中通过 `-k gf-play-speed.dll` 加载（需在加载 `gdxg.dll` 之后）。
- **缓存目录**：支持 `/speed_cache`（可通过 `gf-play-speed-cache-root.txt` 自定义缓存根目录）。
- **联动插件**：内置 `GDBpmSlotV1`，可与 [`gd-bpm-sync.dll` (`v0.4.0`)](../gd-bpm-sync/README.md) 配合使用。
- **本次更新备注（2026-12-31）**：新增了对另一版本 `gdxg.dll` 的支持（如遇到 `unsupported gdxg.dll hash/image; no game hooks installed` 提示，说明当前 `modules/gdxg.dll` 哈希不在支持列表中）。

---

[← 返回 GITADORA 汇总](../README.md) | [← 返回仓库首页](../../README.md)
