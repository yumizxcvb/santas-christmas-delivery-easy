# 🎄 Santa's Christmas Delivery – Easy Version（國小低年級版）

專為國小低年級學生設計的可愛聖誕節英文互動遊戲！幫聖誕老人把禮物送到 **20 戶人家**，完成任務即可點亮整個聖誕村莊！

## ✨ 遊戲特色

- **20 戶可愛馬卡龍聖誕屋**：大按鈕、圓潤字體，適合低年級小朋友在電腦、平板、手機遊玩。
- **總題庫 50 題，每場固定隨機抽 20 題（絕不重複）**：
  - 🖼️ **Picture Questions（圖片猜單字／黑色剪影）**：25 題 → 每場必抽 **10 題**
  - 🔤 **English to Chinese（英文翻中文）**：25 題 → 每場必抽 **10 題**
- **貼心發音按鈕**：英翻中題型附有 `🔊 聽英文發音` 按鈕（使用瀏覽器內建語音）。
- **歡樂／搞笑動畫與 Web Audio 音效**：
  - 答對：聖誕老人把禮物丟進煙囪、窗戶亮燈、`Great Job! / Correct!` + 歡樂音效。
  - 答錯：滑倒滾雪堆／禮物彈飛雪人偷笑、`Oh No! / Try Again!` + 搞笑音效，並顯示正確答案。
- **完整控制**：進度 `8 / 20`、答對／答錯統計、自動下一題開關、音效開關、`Restart` 重新抽題、過關星星評價與錯題小複習。

## 📁 檔案結構

- `index.html`：主頁面
- `src/data/questions.js`：50 題獨立題庫（隨時可直接編輯）
- `src/assets/silhouettes.js`：25 個黑色剪影 SVG
- `src/assets/illustrations.js`：聖誕老人、聖誕屋、成功／失敗動畫 SVG
- `src/audio/sound.js`：Web Audio 音效 + 英文發音
- `src/game/engine.js`：抽題、計分與狀態管理
- `src/app.js`：畫面互動控制
- `src/styles/`：馬卡龍配色、響應式版面與動畫
- `vercel.json`：Vercel 部署設定（固定 `.vercel.app` 網址）
