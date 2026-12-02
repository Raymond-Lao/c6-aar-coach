# 线上验收记录

时间：2026-12-02

| 项目 | 结果 | 证据 |
|---|---|---|
| 公开链接 | `https://eduseed-aar-coach.app.workbuddy.host/?sharecode=XABZBL3GIW` | 返回 HTTP 200 |
| 首屏加载 | 1414 ms | Playwright `page.goto(waitUntil: load)` 计时，要求 < 5 秒 |
| 云端模型列表 | 14 个可用模型 | `cloud.llm.models.list()` 成功 |
| 本地端到端 | 57.3 秒完成，5 张评分卡、6 条改进项 | 真实 Chrome 操作「一键示例 → 开始复盘 → 导出」 |
| 线上端到端 | 53.4 秒完成，评分 62/100 | 使用公开链接重复同一流程 |
| 导出 | `挑战复盘报告_2026-12-02.md` 下载成功 | Playwright download 事件 |
| 移动端 | 390×844 视口无横向溢出 | 截图留证 |
| 错误路径 | 停止按钮、超时保护、错误分类与重试 | `app.js` `callModel` / `friendlyError` |

说明：模型输出存在采样随机性，同一份示例材料的总分在 60–66 之间波动，属正常现象；应用不预设分数。

演示视频：资料包根目录 `李瑞翔_C6_demo.mp4`（33.7 秒）。
