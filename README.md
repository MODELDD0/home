# 个人工具归档（Home）

> 本仓库用于个人工具、补丁与基线文件留档。为降低被外部关键词检索的概率，外层目录名、压缩包名与说明均采用简写代号；**所有压缩包内部保留原始文件名与完整字节，解压即可按原方式使用**。

---

## 一、GD（2512 系列）

完整汇总、SHA-256 对照与搭配速查见：[GD 汇总页](./gd/README.md)

| 代号 / 名称 | 分类 | 功能简介 | 搭配要点 | 说明页 | 下载 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **2512 基线底包（A 版 + O 版）** | 基线备份 | 纯净无改动的 A 版（原版）与 O 版核心底包 | 解压后放 `modules/` 并改回核心底包文件名 | [查看说明](./gd/base-2512/README.md) | [base-a.zip](./gd/base-2512/base-a.zip) / [base-o.zip](./gd/base-2512/base-o.zip) |
| **O 版底包（仅 HR）** | 修改底包 | O 版基线基础上仅加入 HR 随机模式 | 适用 O 版环境，解压后替换核心底包 | [查看说明](./gd/base-o-hr/README.md) | [base-o-hr.zip](./gd/base-o-hr/base-o-hr.zip) |
| **HS 补丁（A 版用，v4）** | 功能补丁 | 适用原版底包的 HS 判定同步补丁（不替换底包） | **需搭配 A 版原版底包**，启动命令加 `-k` 加载包内 DLL | [查看说明](./gd/hs-a/README.md) | [hs-a-v4.zip](./gd/hs-a/hs-a-v4.zip) |
| **HS 套装（O 版用，v4）** | 补丁套装 | 适用 O 版的 HS 套装，附带对应 O+HR 底包与修改版画面补丁 | 适用 O 版环境，解压会替换底包与画面补丁，启动加 `-k` | [查看说明](./gd/hs-o/README.md) | [hs-o-v4.zip](./gd/hs-o/hs-o-v4.zip) |
| **画面/帧率补丁（v0.1.12）** | 画面补丁 | 帧率与分辨率补丁，已扩展兼容多个核心底包 | 含 DLL、配置器与 `.ini` | [查看说明](./gd/afix/README.md) | [afix-0112.zip](./gd/afix/afix-0112.zip) |
| **回放与录像补丁（v4.7.2）** | 录像回放 | 1080p60 MP4/WAV 录制与回放（精简运行包） | 解压合并到根目录，DLL 与 EXE 需成套更新，启动加 `-k` | [查看说明](./gd/rep/README.md) | [rep-472.zip](./gd/rep/rep-472.zip) |
| **自动演奏补丁（v0.4 / v0.3）** | 辅助插件 | G 侧完整自动演奏；`v0.4` 修复与 BPM 同步公用图标 hook 冲突 | 放 `modules/`，启动加 `-k`（无需改核心底包） | [查看说明](./gd/ap/README.md) | [ap-04.zip](./gd/ap/ap-04.zip) / [ap-03.zip](./gd/ap/ap-03.zip) |
| **BPM 同步变速（v0.4.0）** | 变速插件 | 音符流速随 BPM 变化；`v0.4.0` 修复与自动演奏图标 hook 冲突并支持联动 | 放 `modules/`，启动加 `-k` | [查看说明](./gd/bsync/README.md) | [bsync-040.zip](./gd/bsync/bsync-040.zip) |
| **倍速练习补丁（v19）** | 倍速练习 | G 侧 `0.70x ~ 1.50x`（步进 `0.05x`）播放倍速调节，新增另一底包支持 | 放 `modules/`，在底包后通过 `-k` 加载，可与 BPM 同步联动 | [查看说明](./gd/pspd/README.md) | [pspd-19.zip](./gd/pspd/pspd-19.zip) |
| **启动器（DLL 管理）** | 启动管理 | 统一管理启动时加载的各类插件 DLL，省去手改启动脚本 | 搭配 `modules/` 下的各类外挂插件使用 | [查看说明](./gd/launcher/README.md) | [launch.zip](./gd/launcher/launch.zip) |

---

## 二、CH 工具

| 代号 / 名称 | 分类 | 功能简介 | 说明页 | 下载 |
| :--- | :--- | :--- | :--- | :--- |
| **CH 界面扁平化工具** | 小工具 | CH 界面扁平化辅助程序 | [查看说明](./ch/flat/README.md) | [ch-flat.zip](./ch/flat/ch-flat.zip) |

---

## 三、大文件外链归档

- 外链大文件索引：[ext/README.md](./ext/README.md)
