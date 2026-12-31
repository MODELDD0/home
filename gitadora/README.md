# GITADORA 归档汇总（`2025122301`）

> 集中存放 GITADORA `2025122301` 相关的原版 DLL 备份、修改版 DLL 与配套补丁，并附上 SHA-256 便于随时核对当前游戏目录里的 `modules/gdxg.dll` 是哪个版本。

---

## 一、全部文件一览

| 目录 / 条目 | 下载文件 | 大小（压缩 / 解压后） | DLL SHA-256 前 8 位 | 说明与搭配 |
| :--- | :--- | :--- | :--- | :--- |
| [原版备份](./2025122301-ori-backup/README.md) | [`gdxg-ori.zip`](./2025122301-ori-backup/gdxg-ori.zip) | 3.43 MB / 9.09 MB | `0ED4AABC` | `2025122301` 原版 `gdxg.dll`，无额外改动 |
| [原版备份](./2025122301-ori-backup/README.md) | [`gdxg-omni.zip`](./2025122301-ori-backup/gdxg-omni.zip) | 3.43 MB / 9.09 MB | `FD1C7209` | `2025122301` Omni 原版 `gdxg.dll`，无额外改动 |
| [Omni + Hyper Random](./gdxg-omni-hran/README.md) | [`gdxg-omni-仅hran.zip`](./gdxg-omni-hran/gdxg-omni-%E4%BB%85hran.zip) | 3.43 MB / 9.09 MB | `2CFC8523` | Omni 版 `gdxg.dll`，仅加入 Hyper Random |
| [HANDSYNC 补丁](./handsync-patch/README.md) | [`HANDSYNC补丁.zip`](./handsync-patch/HANDSYNC%E8%A1%A5%E4%B8%81.zip) | 0.89 MB | `955E58E2`（zip） | 给原版用的 HANDSYNC v4 补丁，**需搭配原版 DLL**，Spice 需加 `-k gd-handsync.dll` |

---

## 二、常见搭配速查

- **纯原版 + HANDSYNC**：下载 [`gdxg-ori.zip`](./2025122301-ori-backup/gdxg-ori.zip) 解压出 `gdxg-ori.dll`（重命名为 `modules/gdxg.dll`）+ 解压 [`HANDSYNC补丁.zip`](./handsync-patch/HANDSYNC%E8%A1%A5%E4%B8%81.zip) + Spice 启动脚本加 `-k gd-handsync.dll`。
- **Omni + Hyper Random**：下载 [`gdxg-omni-仅hran.zip`](./gdxg-omni-hran/gdxg-omni-%E4%BB%85hran.zip) 解压出 `gdxg-omni-仅hran.dll`（重命名为 `modules/gdxg.dll`）。
- **回退纯净状态**：直接用 [`2025122301-ori-backup/`](./2025122301-ori-backup/README.md) 里对应的原版或 Omni 原版覆盖回去即可。

---

[← 返回仓库首页](../README.md)
