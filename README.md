# 个人插件与原版文件私密归档（Home）

> 本仓库为 **Private 私有仓库**（仅本人登录 GitHub 后可见，不会被搜索引擎或 AI 抓取）。  
> **存放原则**：小体积 DLL、插件与补丁直接存放在仓库对应目录；大体积文件存放在 **Google Drive**，在此处统一维护说明与下载入口。

---

## 一、GITADORA（版本 `2025122301`）

完整汇总、SHA-256 对照与搭配速查见：[GITADORA 专页](./gitadora/README.md)

| 名称 | 类型 | 功能说明 | 搭配要求 | 详细说明 | 文件直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **原版 `gdxg.dll` 备份（原版 + Omni）** | 原版备份 | 适用于 `2025122301` 的干净原版与 Omni 原版 `gdxg.dll`，无任何额外改动 | 解压后替换游戏目录 `modules/gdxg.dll`，注意区分原版 / Omni 版 | [查看说明](./gitadora/2025122301-ori-backup/README.md) | [gdxg-ori.zip](./gitadora/2025122301-ori-backup/gdxg-ori.zip) / [gdxg-omni.zip](./gitadora/2025122301-ori-backup/gdxg-omni.zip) |
| **Omni 版 `gdxg.dll`（仅 Hyper Random）** | 修改版 DLL | Omni 版 `gdxg.dll`，在原 Omni 基础上仅加入了 Hyper Random | 适用于 `2025122301` Omni 环境，解压后改名为 `gdxg.dll` | [查看说明](./gitadora/gdxg-omni-hran/README.md) | [gdxg-omni-仅hran.zip](./gitadora/gdxg-omni-hran/gdxg-omni-%E4%BB%85hran.zip) |
| **HANDSYNC 补丁（原版用，v4）** | 补丁插件 | 给原版用的 HANDSYNC 补丁（不替换 `gdxg.dll`） | **需搭配原版 DLL**，Spice 加 `-k gd-handsync.dll` | [查看说明](./gitadora/handsync-patch/README.md) | [HANDSYNC补丁.zip](./gitadora/handsync-patch/HANDSYNC%E8%A1%A5%E4%B8%81.zip) |
| **OmniMix HANDSYNC 补丁（v4）** | 补丁套装 | Omni 用的 HANDSYNC 补丁，附带对应 `gdxg.dll`（Omni + HRan）与修改版 `gd-arena-fix.dll` | 适用于 Omni 环境，解压会替换 `modules/gdxg.dll` 和 `modules/gd-arena-fix.dll`，Spice 加 `-k gd-handsync.dll` | [查看说明](./gitadora/omnimix-handsync-patch/README.md) | [omnimix-hs补丁.zip](./gitadora/omnimix-handsync-patch/omnimix-hs%E8%A1%A5%E4%B8%81.zip) |
| **Arena Fix 帧率/分辨率补丁（v0.1.12）** | 画面补丁 | 帧率 / 分辨率补丁，已扩展兼容多个 `gdxg.dll` | 含 `gd-arena-fix.dll`、配置器和 `.ini` | [查看说明](./gitadora/gd-arena-fix/README.md) | [gd-arena-fix-0.1.12-binary.zip](./gitadora/gd-arena-fix/gd-arena-fix-0.1.12-binary.zip) |
| **Replay 回放与录像补丁（v4.7.2）** | 回放 / 录像 | 1080p60 MP4/WAV 录制与回放补丁（含独立编码器与 FFmpeg 运行库） | 解压合并到根目录，Spice 加 `-k gd-replay.dll`（DLL 与 EXE 需成套更新） | [查看说明](./gitadora/gd-replay/README.md) | [gd-replay-v4.7.2-modules.zip](./gitadora/gd-replay/gd-replay-v4.7.2-modules.zip) |
| **AutoPlay 补丁（v0.4 / v0.3）** | 辅助插件 | GuitarFreaks 完整 AutoPlay；`v0.4` 修复了与 `gd-bpm-sync` 公用图标 hook 的冲突 | 放 `modules/`，Spice 加 `-k gd-autoplay.dll`（无需改 `gdxg.dll`） | [查看说明](./gitadora/gd-autoplay/README.md) | [gd-autoplay.dll (v0.4)](./gitadora/gd-autoplay/gd-autoplay.dll) / [v0.3 归档](./gitadora/gd-autoplay/gd-autoplay-0.3.zip) |
| **BPM Sync 变速补丁（v0.4.0）** | 变速插件 | `gd-bpm-sync.dll`（流速跟随 BPM 变化）；`v0.4.0` 修复了与 `gd-autoplay` 公用图标 hook 的冲突并支持联动 | 放 `modules/`，Spice 加 `-k gd-bpm-sync.dll` | [查看说明](./gitadora/gd-bpm-sync/README.md) | [gd-bpm-sync.dll](./gitadora/gd-bpm-sync/gd-bpm-sync.dll) |
| **GF Play Speed 倍速补丁（v19）** | 倍速练习 | GuitarFreaks `0.70x ~ 1.50x`（`0.05x` 步进）播放倍速调节，新增了对另一版本 `gdxg.dll` 的支持 | 放 `modules/`，Spice 加 `-k gf-play-speed.dll`（在 `gdxg.dll` 之后加载，可与 `gd-bpm-sync` 联动） | [查看说明](./gitadora/gf-play-speed/README.md) | [gf-play-speed.dll](./gitadora/gf-play-speed/gf-play-speed.dll) |

---

## 二、Clone Hero

| 名称 | 类型 | 功能说明 | 详细说明 | 文件直链 |
| :--- | :--- | :--- | :--- | :--- |
| **Clone Hero 界面扁平化工具** | 小工具 | Clone Hero 界面扁平化工具（`clone hero LaneSettings.exe`） | [查看说明](./clone-hero/lane-settings/README.md) | [clone hero LaneSettings.exe](./clone-hero/lane-settings/clone%20hero%20LaneSettings.exe) |

---

## 三、大文件归档（Google Drive）

- 大体积文件索引页：[backups/README.md](./backups/README.md)（后续上传到 Google Drive 的大文件统一登记在此处）
