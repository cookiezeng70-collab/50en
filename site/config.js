// ====== 店家設定:只要改這個檔案就能調整品項、價格、LINE ======
const SHOP = {
  name: "cozypoly",                 // 店名
  tagline: "Cozy & sweet · 為你手作的每一個蛋糕",
  lineId: "@563dwrpz",              // ← 改成你的 LINE 官方帳號 ID(含 @)
  minLeadDays: 5,                       // 至少提前幾天預訂
  sizes: [
    { id: "4", label: "4 吋(約 1–2 人)", price: 480 },
    { id: "6", label: "6 吋(約 4–6 人)", price: 880 },
    { id: "8", label: "8 吋(約 8–10 人)", price: 1380 },
  ],
  flavors: [
    { id: "vanilla", name: "經典香草", extra: 0, desc: "蛋香濃郁的戚風,搭配鮮奶油" },
    { id: "choco",   name: "法芙娜巧克力", extra: 100, desc: "濃郁但不死甜" },
    { id: "matcha",  name: "宇治抹茶", extra: 100, desc: "微苦回甘" },
    { id: "strawberry", name: "草莓鮮奶油", extra: 150, desc: "季節限定,依產季而定" },
    { id: "earlgrey", name: "伯爵茶乳酪", extra: 120, desc: "茶香與乳酪的優雅組合" },
  ],
  // 造型複雜度(字樣/擠花 → 立體翻糖)
  designs: [
    { id: "simple", name: "簡約款", extra: 0,   desc: "鮮奶油抹面、簡單字樣或水果裝飾" },
    { id: "mid",    name: "精緻款", extra: 300, desc: "擠花、手繪、多層次裝飾" },
    { id: "custom", name: "客製款", extra: 800, desc: "立體造型、卡通人物、翻糖(實際價格以討論為準)" },
  ],
  extras: [
    { id: "candle", name: "蠟燭 + 餐具組", price: 30 },
    { id: "plate",  name: "巧克力牌(祝福字)", price: 50 },
    { id: "box",    name: "禮盒包裝", price: 80 },
  ],
  // 預估金額會顯示「預估價 ~ 預估價 + 此數字」的區間
  estimateRange: 300,
  rules: [
    { icon: "📅", title: "提前預訂", text: "請至少於取貨日 5 天前下訂,旺季(聖誕、母親節)建議 2 週前。" },
    { icon: "🎂", title: "訂購流程", text: "選日期 → 選口味尺寸 → 描述款式 → 取得預估金額 → 傳送至 LINE 與店主確認。" },
    { icon: "💰", title: "訂金", text: "於 LINE 確認後,匯款總額 30% 為訂金,收到訂金才算訂單成立。" },
    { icon: "✏️", title: "修改與取消", text: "取貨前 3 天前可免費修改;3 天內恕不更改款式,訂金不退。" },
    { icon: "🚗", title: "取貨方式", text: "僅提供門市自取,請於約定時段取貨,逾時請提前告知。" },
    { icon: "❄️", title: "保存方式", text: "請冷藏 (2–7°C),建議 24 小時內食用完畢,風味最佳。" },
  ],
  // 作品集:image 放圖片路徑(例如 "images/cake1.jpg"),留空則顯示色塊
  gallery: [
    { name: "莓果花園", tag: "生日", color: "#FFF1B5", image: "", note: "6 吋 · 草莓鮮奶油" },
    { name: "雲朵藍", tag: "寶寶", color: "#C1DBE8", image: "", note: "6 吋 · 香草" },
    { name: "抹茶森林", tag: "日常", color: "#E5CC9D", image: "", note: "6 吋 · 宇治抹茶" },
    { name: "巧克力慕斯", tag: "情人節", color: "#8a3a50", image: "", note: "8 吋 · 法芙娜" },
    { name: "金色婚禮", tag: "婚禮", color: "#C1DBE8", image: "", note: "8 吋 · 伯爵茶乳酪" },
    { name: "小熊派對", tag: "客製", color: "#FFF1B5", image: "", note: "6 吋 · 立體造型" },
  ],
};
