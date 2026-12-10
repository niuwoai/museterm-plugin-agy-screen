# museterm-plugin-agy-screen

MuseTerm 的一个示例插件，用来识别 Antigravity（agy）的 MCP 工具审批菜单。宿主只在内置规则返回 `unknown` 时调用它，结果只作为低置信度观察。

- 包名：`@example/museterm-agy-screen`
- 索引：<https://github.com/niuwoai/museterm-plugins-manifest>
- 权限：`palette`、`agent.screen.read`
- `screenProviders`：kind `agy`，导出 `classifyScreen`
- `npm run build` 编译 `src/index.ts` 到 `dist/index.js`；`npm test` 跑截图夹具。
- 不写终端、不联网、不读钥匙串；没有生命周期脚本或本地/git 依赖。
- 许可证：LicenseRef-MuseTerm-Proprietary。
