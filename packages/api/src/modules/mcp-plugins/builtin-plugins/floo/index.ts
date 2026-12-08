import type { BuiltinOrgSeed } from "../types.js"

const i18n = (en: string, zhCN: string) => ({ en, "zh-CN": zhCN })

// Floo hosted remote MCP. Authentication is a Floo API key sent as an
// Authorization: Bearer header (the github plaintext-secret model): the key
// is a plain `secret` configField, templated into the entryPoint headers.
// There are intentionally NO authBindings. Tools are discovered live from
// the upstream server, and include write tools (create_app, plan_deploy,
// set_env_var), so the default reuse scope is per-conversation like github.
export const flooSeed: BuiltinOrgSeed = {
  slug: "floo",
  displayName: "Floo",
  description:
    "Floo - build and run production web apps with your agent: hosting, Postgres, auth, scheduled jobs and storage, managed through MCP.",
  plugins: [
    {
      slug: "remote-mcp",
      displayName: "Floo Remote MCP",
      displayNameI18n: i18n("Floo Remote MCP", "Floo 远程 MCP"),
      description:
        "Create, deploy, and manage production web apps on Floo; tools discovered live.",
      descriptionI18n: i18n(
        "Create, deploy, and manage production web apps on Floo; tools discovered live.",
        "在 Floo 上创建、部署和管理生产 Web 应用；工具实时下发。"
      ),
      longDescription:
        "Floo hosted remote MCP. Your Floo API key is sent as an Authorization: Bearer header to the MCP endpoint.",
      longDescriptionI18n: i18n(
        "Floo hosted remote MCP. Your Floo API key is sent as an Authorization: Bearer header to the MCP endpoint.",
        "Floo 托管远程 MCP；你的 Floo API Key 以 Authorization: Bearer header 发送到 MCP 端点。"
      ),
      summaryI18n: i18n(
        "Build and run production web apps via the Floo hosted MCP.",
        "通过 Floo 托管 MCP 构建和运行生产 Web 应用。"
      ),
      defaultLocale: "en",
      transport: "http",
      entryPoint: JSON.stringify({
        url: "https://api.getfloo.com/mcp",
        headers: { Authorization: "Bearer ${config:apiKey}" },
        protocol: "streamable-http",
      }),
      defaultReuseScope: "conversation",
      requiresHandshake: false,
      categorySlugs: ["integrations-and-automation"],
      tags: [
        "floo",
        "hosting",
        "deploy",
        "postgres",
        "apps",
        "mcp",
        "http",
        "official",
      ],
      // Tools are discovered live from the upstream server; the manifest is a
      // fallback only.
      toolsManifest: [],
      configSchema: {
        type: "object",
        properties: {
          apiKey: {
            type: "string",
            sensitive: true,
            description: "Floo API key",
          },
        },
        required: ["apiKey"],
      },
      configFields: [
        {
          key: "apiKey",
          type: "secret",
          required: true,
          secret: true,
          titleI18n: i18n("API Key", "API Key"),
          descriptionI18n: i18n(
            "Your Floo API key, used as the Authorization: Bearer header for the Floo MCP server.",
            "你的 Floo API Key，作为 Floo MCP Server 的 Authorization: Bearer header 使用。"
          ),
        },
      ],
      validationRules: [
        {
          field: "apiKey",
          rule: "required",
          message: "Floo API key is required.",
        },
        {
          field: "apiKey",
          rule: "min_length",
          value: 10,
          message: "Floo API key looks too short.",
        },
      ],
      setupSteps: [
        {
          id: "credentials",
          title: "Configure Floo",
          description: "Paste your Floo API key.",
          scope: "plugin",
          fields: ["apiKey"],
          helpUrl: "https://getfloo.com/docs/guides/mcp",
          helpText: "Open the Floo MCP guide.",
        },
      ],
      installFlow: {
        steps: [
          {
            id: "credentials",
            kind: "form",
            titleI18n: i18n("Connect Floo", "连接 Floo"),
            descriptionI18n: i18n(
              "Enter your Floo API key. It is sent as an Authorization: Bearer header to the Floo MCP endpoint.",
              "填写 Floo API Key，将作为 Authorization: Bearer header 发送到 Floo MCP 端点。"
            ),
            scope: "plugin",
            fields: ["apiKey"],
            helpUrl: "https://getfloo.com/docs/guides/mcp",
            helpTextI18n: i18n(
              "Open the Floo MCP guide.",
              "查看 Floo MCP 配置文档。"
            ),
          },
          {
            id: "review",
            kind: "confirm",
            titleI18n: i18n("Review and Install", "确认并安装"),
            descriptionI18n: i18n(
              "Review the key and install.",
              "确认 Key 后安装。"
            ),
            scope: "plugin",
            fields: [],
          },
        ],
      },
      // NO authBindings (plaintext-secret model, as in github/firecrawl).
      authorization: {
        requiredPermissions: ["network:outbound"],
        reason:
          "Floo hosted MCP requires outbound network access to create, deploy, and manage apps on Floo.",
      },
    },
  ],
}
