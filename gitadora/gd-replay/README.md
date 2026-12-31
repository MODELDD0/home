# Replay 回放与录像补丁（v4.7.2）

> 适用于 `M32:J:C:A:2025122301`（Windows x64）的回放与 1080p60 MP4/WAV 录像补丁。

---

## 文件信息

| 项目 | 内容 |
| :--- | :--- |
| **精简安装包直链** | [`gd-replay-v4.7.2-modules.zip`](./gd-replay-v4.7.2-modules.zip)（含完整 `modules/` 运行文件、许可及构建说明，直接解压即可使用） |
| **精简包大小 / SHA-256** | 1.17 MB (`1,228,871` 字节) / `509224D718E81AAF2906EDE6D4B99BE91D3288E045C52ACB681D77336970F7B0` |
| **原完整安装包信息** | `gd-replay-v4.7.2-install.zip`（11.69 MB，`SHA-256: C9D969C983DA23C0F0D1A7188DE309B6E42D6B787E6E17AF0921897AE0C3EF06`） |
| **精简说明** | 原完整包多出的 10.52 MB 仅为未修改的 FFmpeg 7.1.3 官方源码包（`FFmpeg-source/ffmpeg-7.1.3.tar.xz`），包内 `BUILD.txt` 注明游戏运行只需要 `modules/`。官方源码下载地址：https://ffmpeg.org/releases/ffmpeg-7.1.3.tar.xz （SHA-256: `F0BF043299DB9E3CAACB435A712FC541FBB07DF613C4B893E8B77E67BAF3ADBE`） |
| **核心运行文件** | `modules/gd-replay.dll`、`modules/gd-encoder.exe`、`modules/gd-replay.ini`、`modules/gd-replay-README.txt`、`modules/gd-ffmpeg/{avcodec-61.dll, avutil-59.dll}` |

---

## 安装与使用要点（摘自 `modules/gd-replay-README.txt`）

1. **安装步骤**：
   - 退出游戏，备份 `modules/` 下现有 `gd-replay.dll`、`gd-encoder.exe`、`gd-replay.ini`。
   - 将压缩包合并解压到游戏根目录（`contents` 目录）。**DLL 与 EXE 必须成套更新，不能混用 v4.7.1 或更早版本**，且必须保留 `modules/gd-ffmpeg/` 相对路径。
   - 若沿用旧 `gd-replay.ini` 且其中为 `AACMode=direct`，请改用新 INI 或显式改为 `AACMode=ffmpeg`。
2. **Spice 启动参数**：添加 `-k gd-replay.dll`（**不要手动运行 `gd-encoder.exe`**）。未修改 `spice64.exe` 或 `gdxg.dll`。
3. **游戏内保存录像**：
   - 默认通关后看实体 **SMALL 副屏右下角**：橙色三角可点击，**变绿**表示已预约保存，离开结算界面后写盘；红叉表示无可用录像。
   - 录像默认输出至 `..\recordings`（相对 `modules`），格式 1080p 60fps H.264（10 Mbps）+ AAC 192 kbps，默认同时写同名 WAV（可在 `gd-replay.ini` 调整 `SaveWav`、`RecordingGainDb` 等）。
   - 退出游戏前请等待后台封装完成（日志出现 `SAVED MP4`）。
4. **Premium Free 快速重开**：`PremiumFreeRestart=1` 默认开启，连续重开只保留最后一次演奏，需配合 `Backend=isolated`。
5. **排查日志**：
   - `modules/gd-replay.log`（搜索 `=== gd-replay v4.7.2 game pid=`）
   - `modules/gd-encoder.log`（核对 `H264 active`、`Stream confirmed`、`SAVED MP4`）

---

[← 返回 GITADORA 汇总](../README.md) | [← 返回仓库首页](../../README.md)
