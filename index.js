const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

// 代理 github.com
app.use('/', createProxyMiddleware({
  target: 'https://github.com',
  changeOrigin: true,
  followRedirects: true,
  pathRewrite: { '^/': '/' },
  onProxyReq(proxyReq) {
    proxyReq.setHeader('User-Agent', 'git/2.40.0');
  }
}));

// 代理 raw.githubusercontent.com
app.use('/raw', createProxyMiddleware({
  target: 'https://raw.githubusercontent.com',
  changeOrigin: true,
  pathRewrite: { '^/raw': '' }
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});