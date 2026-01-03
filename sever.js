const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 讓 Express 提供 public 資料夾內的靜態檔案
app.use(express.static('public'));

// 處理表單提交的路由 (未來擴充用)
app.post('/contact', (req, res) => {
    // 這裡可以加入傳送 Email 或存入資料庫的邏輯
    res.send('感謝您的諮詢，我們將儘快聯絡您！');
});

app.listen(PORT, () => {
    console.log(`其豐企業行官網運行中：http://localhost:${PORT}`);
});