# GuitarFreaks AutoPlay 补丁（当前 `v0.4` / 归档 `v0.3`）

> 适用于 `M32 2025122301`（x64）的 GuitarFreaks 完整 AutoPlay 补丁（自动按弦、自动拨弦与自动抬琴，仅供离线演示）。

---

## 文件信息

| 版本 | 下载直链 | 大小 | SHA-256 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| **`v0.4`（最新推荐）** | [`gd-autoplay.dll`](./gd-autoplay.dll) | 0.17 MB (`173,056` 字节) | `A8A3C443E98FBCEBDA19100973561415B986E9568D9C576E4A9A1B53BCD50252` | 2026-12-31 更新版，解决与 `gd-bpm-sync` 公用图标 hook 的冲突 |
| `v0.3`（旧版归档） | [`gd-autoplay-0.3.zip`](./gd-autoplay-0.3.zip) | 0.09 MB (`92,347` 字节) | `8120F97F6ED79B6D30E39954516BEE6C7132D951245BB27ABDB63DEFCDB3EBD2` | 含 `gd-autoplay.dll` (0.3)、`README.txt` 与 `MinHook-LICENSE.txt` |

---

## 安装与使用说明（基于 0.3 说明文档整理）

1. **安装方式**（无需修改原版 `gdxg.dll` 或游戏素材）：
   - 关闭游戏，将最新的 `gd-autoplay.dll` 放入游戏目录的 `modules/` 中。
   - 在启动 BAT 的 `spice64.exe` 命令末尾添加 `-k gd-autoplay.dll`（建议复制一份启动 BAT 副本专门用于 AutoPlay，移除该参数即恢复）。
2. **开启方式**：
   - `GF Settings → ASSIST（アシスト）→ AUTO → 第四行 AUTO PLAY`（`OFF` / `PICK` / `NECK` 保持原意）。
   - 仅针对主玩家，结算沿用 PICK；重启游戏后需重新选择。
   - **注意**：补丁不拦截成绩保存或上传，建议离线演示使用。
3. **生效验证**：
   - 启动后查看游戏工作目录 `gd-autoplay.log`，首行应包含 `active: GF Settings / AUTO / AUTO PLAY (0.4)`；进入辅助页可见 `AUTO PLAY caption attached`。

---

## 更新备注

- **`v0.4`（2026-12-31）**：解决了 `gd-autoplay` 与 [`gd-bpm-sync`](../gd-bpm-sync/README.md)（`v0.4.0`）公用图标 hook 的冲突问题，两者可同时加载使用。
- **`v0.3`**：修复 AUTO PLAY 在长押起点立即松手的问题，按谱面时长保持并保留原有长押奖励计时。

---

[← 返回 GITADORA 汇总](../README.md) | [← 返回仓库首页](../../README.md)
