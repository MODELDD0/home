# BPM Sync 变速补丁（`gd-bpm-sync.dll`，当前 `v0.4.0`）

> GITADORA 变速补丁（`gd-chart-effects 0.4.0`，开启后音符流速跟随曲目 BPM 变化：`ON: Note speed follows BPM changes.`）。

---

## 文件信息

| 项目 | 内容 |
| :--- | :--- |
| **文件直链（最新 `v0.4.0`）** | [`gd-bpm-sync.dll`](./gd-bpm-sync.dll) |
| **大小** | 0.32 MB (`335,872` 字节) |
| **SHA-256（`v0.4.0`）** | `B3E1FB3EE3EDCCE7CD54A87766F4D404912C07525357B84D266A8E42081F531A` |
| **上一版记录（`v0.3.0`）** | SHA-256 `EC9F0BC3AD3F5E1BFAC841AFA4B0007882F7152C52EB5D8B965525D2F5518BBF`（可在 Git 历史回溯） |

---

## 使用与联动说明

- **存放位置**：将 `gd-bpm-sync.dll` 放入游戏目录的 `modules/` 文件夹下。
- **加载方式**：在 Spice 启动命令中通过 `-k gd-bpm-sync.dll` 加载。
- **日志验证**：启动后会记录到 `effects.log`（含 `gd-chart-effects 0.4.0 start; BPM SYNC OFF`）。
- **联动特性（`v0.4.0`）**：新增 `GDBpmSlotV1` 接口，可与 [`gf-play-speed.dll`](../gf-play-speed/README.md) 配合使用，并识别 `gd-autoplay.dll`。
- **补充备注**：*（待补充游戏内开关位置、适用 `gdxg.dll` 版本及具体注意事项）*

---

[← 返回 GITADORA 汇总](../README.md) | [← 返回仓库首页](../../README.md)
