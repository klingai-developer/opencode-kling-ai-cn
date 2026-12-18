# opencode-kling-ai-cn（可灵 AI 中国区）

**可灵 AI（Kling AI 中国区 `klingai.com`）** 官方 [OpenCode](https://opencode.ai) 插件 — 开箱即用自动注册国内区 Streamable HTTP 远程 MCP（`https://klingai.com/mcp/plugin`，OAuth 2.1 + PKCE）并挂载官方中文/双语多模态 Agent Skills。

> 国际版（`https://kling.ai/mcp/plugin`）请使用 [`klingai-developer/opencode-kling-ai`](https://github.com/klingai-developer/opencode-kling-ai)。

## 快速安装

在 `opencode.json` 中添加插件与 MCP 配置：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["https://github.com/klingai-developer/opencode-kling-ai-cn"],
  "mcp": {
    "kling-ai-cn": {
      "type": "remote",
      "url": "https://klingai.com/mcp/plugin",
      "enabled": true
    }
  }
}
```

执行一次 OAuth 2.1 登录授权：

```bash
opencode mcp auth kling-ai-cn
```

可灵官方 MCP 指南：https://klingai.com/app/mcp/guide

## 核心亮点 — 支持可灵 4.5 Preview

- **可灵 4.5 Preview（`kling-video-v4_5_preview`）** *（以 `who_am_i` 实时下发为准）*：支持单次 **3–45 秒** 超长镜头直出、最高 **16,000 Token** 复杂长提示词遵循，以及 **480p 样片生成 → `draft_to_final_video` 一键升级 1080p**。
- **全模态 MCP 能力**：覆盖文/图生图、文/图生视频、全能参考（`omni_ref_video`）、动作控制（`motion_control`）、主体库（`element_*`）、可灵 Audio 1.0 与灵感值检查（`query_membership_and_credits`）。
