# 个人插件与原版文件私密归档（Home）

> 本仓库为 **Private 私有仓库**（仅本人登录 GitHub 后可见，不会被搜索引擎或 AI 抓取）。  
> **存放原则**：小文件（脚本、轻量插件、配置文件）直接存在仓库对应目录；大文件（原版安装包、大体积压缩包）存放在 **Google Drive**，在此处统一维护功能说明、搭配关系与直达链接。

---

## 一、总览索引

| 名称 | 分类 | 核心功能（防遗忘） | 搭配使用 / 依赖 | 详细说明 | 获取文件 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **demo-quick-helper**（示范） | 自研插件 | 校验并格式化 JSON 配置文件，自动备份旧配置 | 需搭配 Node.js 18+；可配合下方示范软件的 `config.json` 使用 | [查看说明](./plugins/demo-quick-helper/README.md) | [demo-helper.js](./plugins/demo-quick-helper/demo-helper.js) |
| **示例原版软件 v3.2.0**（示范） | 原版备份 | 干净无广告的旧版主程序留档（新版移除了插件接口） | 建议搭配 `demo-quick-helper` 使用；安装后需关闭自动更新 | [查看原版清单](./backups/README.md) | [Google Drive 链接（示例）](https://drive.google.com/) |

---

## 二、仓库结构

- **[`plugins/`](./plugins/demo-quick-helper/README.md)**：自己开发或修改的插件、脚本、配置（每个项目独立建文件夹，内含 `README.md` 说明 + 小文件本体）
- **[`backups/`](./backups/README.md)**：原版大文件备份索引（大文件放 Google Drive，这里记录版本号、留档原因、搭配用法和网盘链接）

---

## 三、日常维护速查（网页端直接操作）

无需额外工具，打开本页面即可维护：

1. **新增一个自研小插件**
   - 点仓库页面右上角 **Add file → Create new file**，文件名输入 `plugins/插件名/README.md`，复制[示范说明](./plugins/demo-quick-helper/README.md)的格式写清楚功能和搭配方式。
   - 进入新建的 `plugins/插件名/` 目录，点 **Add file → Upload files** 直接把插件小文件拖进去。
   - 回到本页点击右上角铅笔图标（Edit），在上方总览表里加一行。
2. **新增一个 Google Drive 大文件备份**
   - 把大文件上传到 Google Drive（权限保持默认“受限/仅自己可见”即可，更安全），右键复制链接。
   - 打开 [`backups/README.md`](./backups/README.md) 点击铅笔图标编辑，补充一条记录并粘贴链接。
   - 回到本页总览表加一行索引。
