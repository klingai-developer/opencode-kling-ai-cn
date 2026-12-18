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
