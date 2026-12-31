# GITADORA 归档汇总（`2025122301`）

> 集中存放 GITADORA `2025122301` 相关的原版 DLL 备份、修改版 DLL 与各类功能补丁，并附上 SHA-256 便于随时核对当前游戏目录里的文件版本。

---

## 一、核心 DLL（`modules/gdxg.dll`）

| 目录 / 条目 | 下载文件 | 大小（压缩 / 解压后） | DLL SHA-256 前 8 位 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| [原版备份](./2025122301-ori-backup/README.md) | [`gdxg-ori.zip`](./2025122301-ori-backup/gdxg-ori.zip) | 3.43 MB / 9.09 MB | `0ED4AABC` | `2025122301` 原版 `gdxg.dll`，无额外改动 |
| [原版备份](./2025122301-ori-backup/README.md) | [`gdxg-omni.zip`](./2025122301-ori-backup/gdxg-omni.zip) | 3.43 MB / 9.09 MB | `FD1C7209` | `2025122301` Omni 原版 `gdxg.dll`，无额外改动 |
| [Omni + Hyper Random](./gdxg-omni-hran/README.md) | [`gdxg-omni-仅hran.zip`](./gdxg-omni-hran/gdxg-omni-%E4%BB%85hran.zip) | 3.43 MB / 9.09 MB | `2CFC8523` | Omni 版 `gdxg.dll`，仅加入 Hyper Random |

---

## 二、功能补丁与插件

| 目录 / 条目 | 下载文件 | 大小 | 文件 SHA-256 前 8 位 | 用途与搭配要点 |
| :--- | :--- | :--- | :--- | :--- |
| [HANDSYNC（原版用）](./handsync-patch/README.md) | [`HANDSYNC补丁.zip`](./handsync-patch/HANDSYNC%E8%A1%A5%E4%B8%81.zip) | 0.89 MB | `955E58E2` | 给原版用的 HANDSYNC v4，**需搭配原版 DLL**，Spice 加 `-k gd-handsync.dll` |
| [HANDSYNC（Omni 用）](./omnimix-handsync-patch/README.md) | [`omnimix-hs补丁.zip`](./omnimix-handsync-patch/omnimix-hs%E8%A1%A5%E4%B8%81.zip) | 4.75 MB | `8D7243CF` | Omni 用的 HANDSYNC v4，附带对应 `gdxg.dll`（`2CFC8523`）和修改版 `gd-arena-fix.dll`，Spice 加 `-k gd-handsync.dll` |
| [Arena Fix（帧率/分辨率）](./gd-arena-fix/README.md) | [`gd-arena-fix-0.1.12-binary.zip`](./gd-arena-fix/gd-arena-fix-0.1.12-binary.zip) | 1.13 MB | `3E4899C2` | 帧率 / 分辨率补丁 `0.1.12`，已扩展兼容多个 `gdxg.dll` |
| [Replay（回放/录像）](./gd-replay/README.md) | [`gd-replay-v4.7.2-modules.zip`](./gd-replay/gd-replay-v4.7.2-modules.zip) | 1.17 MB | `509224D7` | 回放与 1080p60 录像补丁 `v4.7.2`（精简运行包，含 `modules/` 全部文件），Spice 加 `-k gd-replay.dll` |
| [AutoPlay（v0.4 / v0.3）](./gd-autoplay/README.md) | [`gd-autoplay.dll`](./gd-autoplay/gd-autoplay.dll)（v0.4） | 0.17 MB | `A8A3C443` | GuitarFreaks 完整 AutoPlay；`v0.4` 解决了与 `gd-bpm-sync` 公用图标 hook 的问题，Spice 加 `-k gd-autoplay.dll` |
| [BPM Sync（v0.4.0）](./gd-bpm-sync/README.md) | [`gd-bpm-sync.dll`](./gd-bpm-sync/gd-bpm-sync.dll) | 0.32 MB | `B3E1FB3E` | 变速补丁（流速随 BPM 变化）；`v0.4.0` 解决了与 `gd-autoplay` 公用图标 hook 的问题并支持 `GDBpmSlotV1` 联动，Spice 加 `-k gd-bpm-sync.dll` |
| [GF Play Speed（v19）](./gf-play-speed/README.md) | [`gf-play-speed.dll`](./gf-play-speed/gf-play-speed.dll) | 0.67 MB | `55709AE8` | GuitarFreaks `0.70x ~ 1.50x`（`0.05x` 步进）倍速游玩补丁，新增对另一版本 `gdxg.dll` 的支持，Spice 加 `-k gf-play-speed.dll` |

---

## 三、常见搭配速查

- **原版 + HANDSYNC**：[`gdxg-ori.zip`](./2025122301-ori-backup/gdxg-ori.zip)（解压改名 `modules/gdxg.dll`）+ [`HANDSYNC补丁.zip`](./handsync-patch/HANDSYNC%E8%A1%A5%E4%B8%81.zip) + Spice 参数 `-k gd-handsync.dll`。
- **Omni + HANDSYNC + HRan**：直接解压 [`omnimix-hs补丁.zip`](./omnimix-handsync-patch/omnimix-hs%E8%A1%A5%E4%B8%81.zip)（自带 `2CFC8523` 版 `gdxg.dll` 与修改版 `gd-arena-fix.dll`）+ Spice 参数 `-k gd-handsync.dll`。
- **独立外挂插件（按需在 Spice 启动命令追加 `-k`）**：
  - 回放录像：`-k gd-replay.dll`
  - 自动演奏（GF）：`-k gd-autoplay.dll`（`v0.4` 已修复与 `gd-bpm-sync` 公用图标 hook 的冲突，可同开）
  - BPM 同步变速：`-k gd-bpm-sync.dll`（`v0.4.0` 已修复与 `gd-autoplay` 公用图标 hook 的冲突，并支持与 `gf-play-speed` 联动）
  - GF 曲速倍率（0.70x–1.50x）：`-k gf-play-speed.dll`（`v19` 新增对另一版本 `gdxg.dll` 的支持）
- **回退纯净状态**：用 [`2025122301-ori-backup/`](./2025122301-ori-backup/README.md) 覆盖回 `modules/gdxg.dll`，并移除对应 `-k` 参数。

---

[← 返回仓库首页](../README.md)
