---
description: "CineRename 媒体库数据导出指南：支持将影视清单、匹配的 TheTVDB 元数据、分辨率与音视频编码等技术规格一键导出为标准 CSV 与 JSON 格式，方便进行媒体库盘点、备份与外部工具联动审计。"
---

# 数据导出

CineRename 不仅能重命名您的文件，还允许您以标准化格式导出有用的数据，以便为其他工具（电子表格、脚本、数据库）提供支持。

## 导出重命名报告

在 **Studio** 中，完成模拟或确认重命名后，您可以点击工具栏上的 **导出报告 (Export report)** 按钮。

生成的文件包含精确的演练预览 (dry-run) 和修改信息，可选择以下格式：

- **CSV** (逗号分隔值)：非常适合在 Excel 或 Google Sheets 中打开。包含列：`status`、`source_path`、`current_name`、`suggested_name`、`target_path`、`media_kind`、`detected_kind`、`source_label`、`confidence`、`template_name`、`warnings`、`error_message`。
- **JSON**：结构化对象，包含 `generatedAt`、`batchId`、`summary` (`totalItems`、`readyCount`、`reviewCount`、`blockedCount`) 和 `items` 数组。
- **Markdown** (`.md`)：格式化表格，展示批次摘要、计数和状态指示。

匹配状态说明：
- `ready`：高可信度匹配，可直接执行
- `review`：低置信度或有歧义，需要人工复核
- `blocked`：验证错误、文件冲突或无法解析路径

### JSON 报告示例

```json
{
  "generatedAt": "2026-09-07T10:00:00Z",
  "batchId": "preview-20260907-001",
  "summary": {
    "totalItems": 1,
    "readyCount": 1,
    "reviewCount": 0,
    "blockedCount": 0
  },
  "items": [
    {
      "itemId": "item-1",
      "status": "ready",
      "sourcePath": "/downloads/Breaking.Bad.S01E01.mkv",
      "currentName": "Breaking.Bad.S01E01.mkv",
      "suggestedName": "Breaking Bad - S01E01 - Pilot.mkv",
      "targetPath": "/media/Series/Breaking Bad/Season 01/Breaking Bad - S01E01 - Pilot.mkv",
      "mediaKind": "series",
      "detectedKind": "series_episode",
      "sourceLabel": "TheTVDB",
      "confidence": 98,
      "templateName": "Default Series",
      "warnings": [],
      "errorMessage": null
    }
  ]
}
```

## 导出剧集列表（时间表）

如果您在 CineRename 中加载了一部剧集，软件会从 TheTVDB 或 TVmaze 获取该剧集的完整结构（包括缺失的或尚未播出的剧集）。

您可以导出这个完整的列表来追踪您的观看进度或计划您的下载：

1. 点击侧面板中剧集名称旁边的 **剧集选项 (Series options)** 图标（三个小点）。
2. 点击 **导出剧集列表 (Export episodes list)**。
3. 选择格式：
   - `CSV`
   - `TSV` (制表符分隔值)
   - `JSON`

导出内容包括：
- 剧集标题
- 季数和集数
- 剧集标题（使用您首选的语言）
- 官方首播日期 (Air Date)
- 绝对标识符（对于动漫很有用）

::: tip 自动化
如果您使用 CLI (`cinerename`)，您可以使用 `--json` 标志强制以 JSON 格式输出，以在标准输出 (`stdout`) 上检索所有元数据，这相当于自动导出。
:::

## 不含密钥的 JSON 设置导出与导入（跨机迁移）

在**偏好设置 → 配置迁移（Portability）**中，可将完整 CineRename 配置（预设、文件与文件夹模板、剧集排序偏好、监控文件夹与自动化规则）导出为便携 JSON：

- **自动剥离全部密钥** — API 密钥、下载客户端密码、Plex/Emby/Kodi/Telegram/Gotify/ntfy 令牌及 AI 助手密钥均不会写入导出文件。
- **安全导入保护** — 导入到其他设备时，缺少本地令牌的 Plex 钩子会自动关闭，且所有 **`ShellCommand` 脚本钩子默认以禁用状态导入**，防止意外执行本地命令。
