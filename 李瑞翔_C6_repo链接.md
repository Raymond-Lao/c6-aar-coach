# 李瑞翔 · C6 源码仓库

**仓库地址：** https://github.com/Raymond-Lao/c6-aar-coach

公开仓库，无需登录即可查看源码。

## 仓库内容

| 文件 | 说明 |
|---|---|
| `index.html` | 页面结构与文案；仅访问统计脚本走官方 CDN，AI SDK 已改为本地内置（见 `vendor/`） |
| `styles.css` | 视觉样式、响应式断点、打印样式 |
| `app.js` | 四步 AI 工作流、状态管理、报告渲染、导出与错误处理 |
| `cloud-config.js` | 云服务公开配置（endpoint / publishableKey，不是密钥） |
| `vendor/workbuddy-cloud-sdk.global.js` | 官方 SDK 浏览器构建（`@dev`，内置以保证可用性） |
| `docs/VERIFICATION.md` | 线上首屏、AI 流程、导出与移动端实测数据 |
| `README.md` | 产品介绍、本地运行、目录与安全说明 |
| `.gitignore` | 忽略依赖与临时文件 |

## Git 提交记录

```
d2f8d81 docs: add live verification record
7d1c5ef feat: ship EduSeed AAR coach web app with 4-step AI workflow
```

以上文件与线上部署版本一致；`docs/VERIFICATION.md` 可作为公开链接可用性的验收佐证。

## 本地运行

```bash
git clone https://github.com/Raymond-Lao/c6-aar-coach.git
cd c6-aar-coach
python -m http.server 8765 --bind 127.0.0.1
# 浏览器打开 http://127.0.0.1:8765/
```

说明：本项目是纯静态站点，无 npm 构建步骤。AI 调用走应用自己的云服务通道；正式演示请使用上面的公开链接。

## 安全与合规

- 仓库内没有任何模型 API Key 或长期凭证；`publishableKey` 是服务端校验用的公开标识。
- 用户输入的材料不会写入仓库或本地历史。
- 模型输出按纯文本渲染，不执行、不拼接 HTML。
