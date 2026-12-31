# 个人插件与原版文件私密归档（Home）

> 本仓库为 **Private 私有仓库**（仅本人登录 GitHub 后可见，不会被搜索引擎或 AI 抓取）。  
> **存放原则**：小体积 DLL、插件与补丁直接存放在仓库对应目录；大体积文件存放在 **Google Drive**，在此处统一维护说明与下载入口。

---

## 一、GITADORA（版本 `2025122301`）

完整汇总与 SHA-256 对照见：[GITADORA 专页](./gitadora/README.md)

| 名称 | 类型 | 功能说明 | 搭配要求 | 详细说明 | 文件直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **原版 `gdxg.dll` 备份（原版 + Omni）** | 原版备份 | 适用于 `2025122301` 的干净原版与 Omni 原版 `gdxg.dll`，无任何额外改动 | 解压后替换游戏目录 `modules/gdxg.dll`，注意区分原版 / Omni 版 | [查看说明](./gitadora/2025122301-ori-backup/README.md) | [gdxg-ori.zip](./gitadora/2025122301-ori-backup/gdxg-ori.zip) / [gdxg-omni.zip](./gitadora/2025122301-ori-backup/gdxg-omni.zip) |
| **Omni 版 `gdxg.dll`（仅 Hyper Random）** | 修改版 DLL | Omni 版 `gdxg.dll`，在原 Omni 基础上仅加入了 Hyper Random | 适用于 `2025122301` Omni 环境，解压后改名为 `gdxg.dll` | [查看说明](./gitadora/gdxg-omni-hran/README.md) | [gdxg-omni-仅hran.zip](./gitadora/gdxg-omni-hran/gdxg-omni-%E4%BB%85hran.zip) |
| **HANDSYNC 补丁（v4）** | 补丁插件 | 给原版用的 HANDSYNC 补丁（含 `gd-handsync.dll` 与界面 `.ifs`） | **需搭配原版 DLL**，并在 Spice 启动命令中添加 `-k gd-handsync.dll` | [查看说明](./gitadora/handsync-patch/README.md) | [HANDSYNC补丁.zip](./gitadora/handsync-patch/HANDSYNC%E8%A1%A5%E4%B8%81.zip) |

---

## 二、大文件归档（Google Drive）

- 大体积文件索引页：[backups/README.md](./backups/README.md)（后续上传到 Google Drive 的大文件统一登记在此处）
