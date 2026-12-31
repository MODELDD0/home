# GuitarFreaks AutoPlay 补丁（v0.3）

> 适用于 `M32 2025122301`（x64）的 GuitarFreaks 完整 AutoPlay 补丁（0.3 修复了长押起点立即松手的问题，支持自动按弦、自动拨弦与自动抬琴，仅供离线演示）。

---

## 文件信息

| 项目 | 内容 |
| :--- | :--- |
| **压缩包直链** | [`gd-autoplay-0.3.zip`](./gd-autoplay-0.3.zip) |
| **大小** | 0.09 MB (`92,347` 字节) |
| **压缩包 SHA-256** | `8120F97F6ED79B6D30E39954516BEE6C7132D951245BB27ABDB63DEFCDB3EBD2` |
| **包内文件** | `gd-autoplay.dll`、`README.txt`、`MinHook-LICENSE.txt` |

---

## 安装与使用说明（摘自包内 `README.txt`）

1. **安装方式**（无需修改原版 `gdxg.dll` 或游戏素材）：
   - 关闭游戏，将 `gd-autoplay.dll` 放入游戏目录的 `modules/` 中（替换旧版 0.1 / 0.2）。
   - 在启动 BAT 的 `spice64.exe` 命令末尾添加 `-k gd-autoplay.dll`（建议复制一份启动 BAT 副本专门用于 AutoPlay，移除该参数即恢复）。
2. **开启方式**：
   - `GF Settings → ASSIST（アシスト）→ AUTO → 第四行 AUTO PLAY`（`OFF` / `PICK` / `NECK` 保持原意）。
   - 仅针对主玩家，结算沿用 PICK；重启游戏后需重新选择。
   - **注意**：补丁不拦截成绩保存或上传，建议离线演示使用；仅在原生竖向副屏布局下测试过模拟绘制。
3. **生效验证**：
   - 启动后查看游戏工作目录 `gd-autoplay.log`，首行应为 `active`；进入辅助页可见 `AUTO PLAY caption attached`。

---

[← 返回 GITADORA 汇总](../README.md) | [← 返回仓库首页](../../README.md)
