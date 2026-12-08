# 餐餐煮乜好 CookWhat

**正式網站：** [開啟 CookWhat](https://cookwhat-tsangtaklams-projects.vercel.app/)

## 點解要做 CookWhat

「今晚煮乜好？」是不少家庭每天都要想的問題。每個家庭的人數、預算和口味都不同，挑選菜式時還要兼顧食材和菜數。CookWhat 希望讓大家按用餐人數和預算快速配搭一餐，少花時間煩惱今晚煮甚麼。

## 網站功能

- 按用餐人數、每餐預算和想煮的菜數配搭餐單。
- 可選擇餐單要不要湯或甜品，也可在餐單生成器設定辣度。
- 瀏覽中英雙語食譜，涵蓋港式及不同國家的菜式與多種食譜類別。
- 查看各道菜的食材份量、成本估算和營養估值。
- 收藏食譜，並把餐單或食譜整理成購物清單。

## 本機開發

需要 Node.js 和 pnpm。安裝依賴後即可啟動 Vite 開發伺服器：

```bash
pnpm install
pnpm dev:static
```

提交前可執行型別檢查、測試和靜態建置：

```bash
pnpm check
pnpm test
pnpm build:static
```

網站前端以 React、TypeScript 和 Vite 建置；`pnpm build:static` 會產生 `dist/public` 靜態檔案。
