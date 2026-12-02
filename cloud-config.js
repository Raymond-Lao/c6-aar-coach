/* 公共服务配置：来自本应用开通云服务时返回的 publicConfig。
 * endpoint 与 publishableKey 都是公开值，不是 API Key / 密钥；
 * 真正的模型凭证留在本应用的云端，浏览器端永远拿不到。
 * 重新发布时复用同一个应用，域名保持不变。 */
window.WORKBUDDY_PUBLIC_CONFIG = {
  endpoint: "https://eduseed-aar-coach.app.workbuddy.host",
  oauthRelayBaseUrl: "https://www.workbuddy.cn/v2/as/genie-baas/oauth",
  publishableKey: "wbpk_TA8XPfq9KGgC3uF91AFPBI_8kkqUwQFy9kBxpwHQD1PkormWCCOJY0B"
};
