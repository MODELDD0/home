# GD（2512 系列）归档汇总

> 集中存放 2512 版本的纯净核心底包、修改版底包与各类外挂功能补丁，附上核心文件 SHA-256 前缀以便随时核对当前目录里用的是哪一版。

---

## 一、核心底包（放入 `modules/` 后改回核心底包文件名）

| 条目 | 下载包 | 压缩 / 解压大小 | 底包 SHA-256 前 8 位 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| [A 版原版底包](./base-2512/README.md) | [`base-a.zip`](./base-2512/base-a.zip) | 3.43 MB / 9.09 MB | `0ED4AABC` | 2512 纯净原版底包，无额外改动 |
| [O 版原版底包](./base-2512/README.md) | [`base-o.zip`](./base-2512/base-o.zip) | 3.43 MB / 9.09 MB | `FD1C7209` | 2512 纯净 O 版底包，无额外改动 |
| [O 版仅 HR 底包](./base-o-hr/README.md) | [`base-o-hr.zip`](./base-o-hr/base-o-hr.zip) | 3.43 MB / 9.09 MB | `2CFC8523` | O 版底包，仅加入 HR 随机模式 |

---

## 二、功能补丁与插件

| 条目 | 下载包 | 大小 | 文件 SHA-256 前 8 位 | 用途与搭配要点 |
| :--- | :--- | :--- | :--- | :--- |
| [HS 补丁（A 版用）](./hs-a/README.md) | [`hs-a-v4.zip`](./hs-a/hs-a-v4.zip) | 0.89 MB | `955E58E2` | 给 A 版用的 HS v4，**需搭配 A 版原版底包**，启动加 `-k` |
| [HS 套装（O 版用）](./hs-o/README.md) | [`hs-o-v4.zip`](./hs-o/hs-o-v4.zip) | 4.75 MB | `8D7243CF` | 给 O 版用的 HS v4 套装，自带 `2CFC8523` 底包和修改版画面补丁 |
| [画面/帧率补丁](./afix/README.md) | [`afix-0112.zip`](./afix/afix-0112.zip) | 1.13 MB | `3E4899C2` | 帧率 / 分辨率补丁 `v0.1.12`，已扩展兼容多个核心底包 |
| [回放/录像补丁](./rep/README.md) | [`rep-472.zip`](./rep/rep-472.zip) | 1.17 MB | `509224D7` | 1080p60 录像与回放 `v4.7.2`（精简运行包），启动加 `-k` |
| [自动演奏（v0.4）](./ap/README.md) | [`ap-04.zip`](./ap/ap-04.zip) | 0.09 MB | `A8A3C443`（内含 DLL） | G 侧完整自动演奏，`v0.4` 修复与 BPM 同步图标 hook 冲突（另保留 `v0.3`） |
| [BPM 同步（v0.4.0）](./bsync/README.md) | [`bsync-040.zip`](./bsync/bsync-040.zip) | 0.16 MB | `B3E1FB3E`（内含 DLL） | 流速跟随 BPM 变化，`v0.4.0` 修复与自动演奏图标 hook 冲突并支持与倍速联动 |
| [倍速练习（v19）](./pspd/README.md) | [`pspd-19.zip`](./pspd/pspd-19.zip) | 0.14 MB | `55709AE8`（内含 DLL） | G 侧 `0.70x ~ 1.50x`（`0.05x` 步进），新增对另一底包版本的支持 |
| [启动器（DLL 管理）](./launcher/README.md) | [`launch.zip`](./launcher/launch.zip) | 0.02 MB | `EAB667F8`（内含 EXE） | 管理启动时加载的各类外挂 DLL，省去手动改启动参数 |

---

## 三、常见搭配速查

- **插件组合管理**：可直接使用 [`launch.zip`](./launcher/launch.zip) 统一勾选管理启动时加载的 DLL。

- **A 版原版 + HS**：[`base-a.zip`](./base-2512/base-a.zip)（解压替换核心底包）+ [`hs-a-v4.zip`](./hs-a/hs-a-v4.zip) + 启动命令加 `-k <包内 HS 插件名>`。
- **O 版 + HS + HR**：直接解压 [`hs-o-v4.zip`](./hs-o/hs-o-v4.zip)（自带 `2CFC8523` 底包和对应画面补丁）+ 启动命令加 `-k <包内 HS 插件名>`。
- **独立外挂插件（按需在启动命令末尾追加 `-k <解压后的 DLL 文件名>`）**：
  - 回放录像：`rep-472.zip`
  - 自动演奏：`ap-04.zip`（与 `bsync-040.zip` 已解决公用图标 hook 冲突，可同开）
  - BPM 同步：`bsync-040.zip`（支持与 `pspd-19.zip` 联动）
  - 倍速练习：`pspd-19.zip`
- **回退纯净状态**：用 [`base-2512/`](./base-2512/README.md) 覆盖回核心底包，并移除启动脚本里新增的 `-k` 参数。

---

[← 返回首页](../README.md)
