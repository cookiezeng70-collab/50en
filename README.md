# 蛋糕訂購網頁

純靜態網站(無需後端),放在 `site/`。

- `index.html` 店門口(點門進入)
- `shop.html` 店內:黑板(訂購須知)+ 展示櫃(作品集)+ 櫃檯
- `order.html` 訂購流程 → 預估金額 → 帶訂單內容跳轉 LINE 官方帳號
- `admin.html` 店主後台:點選日期產生 `availability.json`
- `config.js` 店名、LINE ID、價格、口味、規則、作品集都在這裡改
- `availability.json` 有空檔的日期與時段

本機預覽:`cd site && python3 -m http.server 8000`
可部署至 GitHub Pages / Cloudflare Pages / Netlify(發佈目錄設為 `site`)。
