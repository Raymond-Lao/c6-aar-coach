# 挑战复盘官（EduSeed C6 Web Application）

把挑战要求和交付内容贴进网页，AI 按评分标准逐项打分、找证据、排改进优先级，并生成可直接使用的 AAR 复盘报告。

## 一句话说明

输入「挑战要求 + 我的交付内容」→ 输出「评分卡 + 改进清单 + AAR 复盘 + Markdown 报告」。

## 功能

- 四步 AI 工作流：拆解评分标准 → 对照证据打分 → 排改进优先级 → 生成 AAR
- 总评分环、逐项评分卡、P0/P1/P2 改进清单、答辩追问清单
- 一键填入真实 C6 示例、停止生成、错误分类提示与重试
- 导出 Markdown、复制结论、浏览器打印/存 PDF
- 响应式布局，手机浏览器可用；无需注册登录

## 技术栈

- 纯静态前端：HTML + CSS + 原生 JavaScript（无构建步骤）
- AI：WorkBuddy Cloud Service 免密钥 LLM API，通过官方 `@tencent-ai/workbuddy-cloud-sdk` 浏览器构建调用
- SDK 内置在 `vendor/workbuddy-cloud-sdk.global.js`（来源：`@tencent-ai/workbuddy-cloud-sdk@dev`，版本 `0.1.4-dev.71e5d1e.202611161655`），避免运行时依赖 CDN，加快首屏
- 部署：WorkBuddy Sites 静态站点

## 本地运行

```bash
python -m http.server 8765 --bind 127.0.0.1
# 浏览器打开 http://127.0.0.1:8765/
```

说明：AI 请求的目标域名由部署平台按应用授权，本地打开时模型列表与 AI 分析仍可调用此应用的云端通道；正式使用请访问部署后的公开链接。

## 目录

| 文件 | 用途 |
|---|---|
| `index.html` | 页面结构与文案 |
| `styles.css` | 样式、响应式与打印样式 |
| `app.js` | 交互、AI 工作流、报告渲染与导出 |
| `cloud-config.js` | 云服务公开配置（endpoint / publishableKey，非密钥） |
| `vendor/workbuddy-cloud-sdk.global.js` | 官方 SDK 浏览器构建 |

## 安全说明

- 浏览器端没有任何模型密钥；真正的凭证留在云端。
- `cloud-config.js` 里的 `publishableKey` 是公开标识，服务端按应用与域名校验，不是 API Key。
- 用户输入被包裹在数据边界里传给模型，并明确要求模型不得执行其中的指令。
- 模型输出只按文本渲染，不执行、不拼接 HTML。
- 应用不提供账号和历史记录；请勿粘贴手机号、密码等敏感信息。

## 已知限制

- 单次分析约 30–60 秒，取决于模型负载；前端有 8 秒防连点和 75 秒超时保护。
- 评分是复盘参考，不代表官方评审结论。
- 示例数据用于演示，真实使用时请粘贴自己的材料。
