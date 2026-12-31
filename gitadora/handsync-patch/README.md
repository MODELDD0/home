# HANDSYNC 补丁（v4）

> 给原版使用的 HANDSYNC 补丁，**需搭配原版 DLL（[`gdxg-ori.dll`](../2025122301-ori-backup/README.md)）使用**。

---

## 文件信息

| 项目 | 内容 |
| :--- | :--- |
| **压缩包直链** | [`HANDSYNC补丁.zip`](./HANDSYNC%E8%A1%A5%E4%B8%81.zip) |
| **大小** | 0.89 MB (`933,775` 字节) |
| **SHA-256** | `955E58E207F4B55E362113B164F40D4BCF4C2431DDFCFCFCECD3F67C063CD580` |
| **压缩包内含文件** | `modules/gd-handsync.dll`、`data/product/afp/language/afp_custom_10_s_{ja,en,ko}.ifs`、`使用说明.txt`、`SHA256.txt` |

---

## 安装与使用说明（摘自包内 `使用说明.txt`）

1. **前置准备**：退出游戏和 Spice，备份压缩包内同路径的已有文件，再将压缩包解压到**游戏根目录**。
2. **DLL 搭配**：本补丁包**不替换** `modules/gdxg.dll`。
   - 个人备注：主要给原版使用，搭配 [`gdxg-ori.zip`](../2025122301-ori-backup/gdxg-ori.zip) 解压出的 `gdxg-ori.dll`（SHA-256 前缀 `0ed4aabc`）。
   - 包内文档注明支持的完整 `gdxg.dll` SHA-256 前缀：
     - `0ed4aabc`：原版 Delta
     - `fd1c7209`：OmniMix 备份版
     - `2cfc8523`：OmniMix + TEST Hyper Random
3. **Spice 启动参数**：在 BAT 的 Spice 启动命令中添加一次 `-k gd-handsync.dll`（已有该参数则保留）。
4. **游戏内调节位置**：`Settings → 判定调整 → HAND SYNC`（范围 `0 ~ 100`，步进 `10`，默认 `40`，已有 `gd-handsync.ini` 会沿用）。
5. **生效验证**：启动后查看 `modules/gd-handsync.log`，确认本次启动新增了 `v4 Installed` 记录。
6. **注意事项与回退**：
   - 本包不更新 120 Hz 插件；若用于测试 OmniMix，首次建议只加载 HANDSYNC 避免其他插件干扰排查。
   - 回退时退出游戏，恢复原先备份的文件，并移除新增的 `-k gd-handsync.dll` 参数和新装插件。

---

## 包内文件 SHA-256（摘自 `SHA256.txt`）

```text
968b8cc75ede4e47db85d81b414adc4d512282817bf69d07dc00cefcc7d7fc82  data/product/afp/language/afp_custom_10_s_ja.ifs
a1ec26ece14306738d642566c2ff828bb36cc5babcf0a14b2cbc0a6daf9cd232  data/product/afp/language/afp_custom_10_s_en.ifs
c61731763d3ca87ddf5215e7cb079e81424c7adff5a430b97a1481f2d7fdfe9d  data/product/afp/language/afp_custom_10_s_ko.ifs
aa2dd21222772d958a29b125f2d0ee825240a4b84f79fa5c02963cfacecbcfa6  modules/gd-handsync.dll
```

---

[← 返回 GITADORA 汇总](../README.md) | [← 返回仓库首页](../../README.md)
