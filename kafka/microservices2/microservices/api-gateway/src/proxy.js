import { createProxyMiddleware } from "http-proxy-middleware";

export default function proxy(target) {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    onProxyReq(proxyReq, req) {
      console.log(
        `[GATEWAY] ${req.method} ${req.originalUrl} → ${target}`
      );
    },
    onError(err, req, res) {
      console.error("Proxy error:", err.message);
      res.status(502).json({ error: "Bad Gateway" });
    },
  });
}
