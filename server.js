/**
 * 極簡 Express 靜態伺服器
 * 用途：本地端開發與測試
 */
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 提供靜態檔案服務
app.use(express.static(path.join(__dirname), {
  // 安全性標頭
  setHeaders: (res) => {
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('X-Frame-Options', 'DENY');
    res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  }
}));

// 所有路由回傳 index.html（SPA 支援）
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`\n  🌐 個人品牌網頁已啟動！`);
  console.log(`  👉 http://localhost:${PORT}\n`);
});
