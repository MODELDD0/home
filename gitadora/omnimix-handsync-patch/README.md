# OmniMix HANDSYNC 补丁（v4 套装）

> Omni 版专用的 HANDSYNC 补丁包，**已附带对应的 `modules/gdxg.dll`（OmniMix + Hyper Random，`2CFC8523`）和修改后的 `modules/gd-arena-fix.dll`**。

---

## 文件信息

| 项目 | 内容 |
| :--- | :--- |
| **压缩包直链** | [`omnimix-hs补丁.zip`](./omnimix-hs%E8%A1%A5%E4%B8%81.zip) |
| **大小** | 4.75 MB (`4,975,667` 字节) |
| **压缩包 SHA-256** | `8D7243CFC38AE6D436FADBE14A9FFCE80DEE51BAAFA59E2CBE963C67E59257B7` |
| **压缩包内含文件** | `modules/gdxg.dll`、`modules/gd-handsync.dll`、`modules/gd-arena-fix.dll`、`data/product/afp/language/afp_custom_10_s_{ja,en,ko}.ifs`、`使用说明.txt`、`SHA256.txt` |

---

## 安装与使用说明（摘自包内 `使用说明.txt`）

1. **前置准备**：退出游戏和 Spice，备份压缩包内同路径的已有文件，再解压到**游戏根目录**。
2. **附带文件说明**：
   - 本包会替换 `modules/gdxg.dll` 为 **OmniMix + Hyper Random 版**（SHA-256 前缀 `2cfc8523`，无内置 HANDSYNC），同时包含修改后的 `modules/gd-arena-fix.dll`。
3. **Hyper Random 开关位置**：
   - `TEST → GAME OPTIONS → STAND-ALONE PLAY SETTINGS → HYPER RANDOM`（左右切换，启动默认 OFF，FACTORY SETTINGS 恢复 OFF，开关仅对本次进程有效）。
   - ON 将四种随机映射到对应 Hyper 模式，RANDOM OFF 不变；沿用底版的 Cursor Hold，请保留该设置。
4. **Spice 启动参数**：在 BAT 的 Spice 启动命令中添加一次 `-k gd-handsync.dll`（已有该参数则保留）。
5. **HAND SYNC 调节位置**：`Settings → 判定调整 → HAND SYNC`（0 ～ 100，步进 10，默认 40，已有 `gd-handsync.ini` 会沿用）。
6. **生效验证**：查看 `modules/gd-handsync.log`，确认本次启动新增 `v4 Installed` 记录。
7. **排查与回退**：
   - 首次测试 OmniMix 建议先只加载 HANDSYNC，避免其他插件干扰排查。
   - 回退时退出游戏，恢复原先备份文件，并移除新增的 `-k` 参数和新装插件。

---

## 包内文件 SHA-256（摘自 `SHA256.txt`）

```text
968b8cc75ede4e47db85d81b414adc4d512282817bf69d07dc00cefcc7d7fc82  data/product/afp/language/afp_custom_10_s_ja.ifs
a1ec26ece14306738d642566c2ff828bb36cc5babcf0a14b2cbc0a6daf9cd232  data/product/afp/language/afp_custom_10_s_en.ifs
c61731763d3ca87ddf5215e7cb079e81424c7adff5a430b97a1481f2d7fdfe9d  data/product/afp/language/afp_custom_10_s_ko.ifs
aa2dd21222772d958a29b125f2d0ee825240a4b84f79fa5c02963cfacecbcfa6  modules/gd-handsync.dll
2cfc8523a6247d7b34b7bb6ab0a5e2083aa8d2d0ce8aad686b787855f4fe1086  modules/gdxg.dll
```

---

[← 返回 GITADORA 汇总](../README.md) | [← 返回仓库首页](../../README.md)
