# 食譜營養估算：資料來源與計算口徑

## 資料來源

食材營養組成以 USDA FoodData Central 的 SR Legacy 通用食材資料作參考。此資料集可由 [FoodData Central 官方下載頁](https://fdc.nal.usda.gov/download-datasets) 下載；SR Legacy 提供廣泛的食物與營養素資料，但版本較舊，適合作為通用食材估算基準，不代表現行特定品牌或香港市售產品的標籤數值。

FoodData Central 的官方文件說明食物營養值以每 100 克可食部分呈列，並提供由每 100 克值換算份量的公式；其 API 指引亦要求使用者標示資料來源，並確認 USDA FoodData Central 資料為 CC0 公有領域資料。[Foundation Foods 文件](https://fdc.nal.usda.gov/Foundation_Foods_Documentation) [API 指引與授權](https://fdc.nal.usda.gov/api-guide)

## 估算方法

每款食譜先把材料及調味料數量按食材與單位換算成估計可食重量，再以「營養值（每 100 克）× 食材重量（克）÷ 100」計算各項食材貢獻，合計後除以食譜基準份數，得到每人份的熱量、蛋白質、碳水化合物、脂肪、膳食纖維及鈉。熱量以 kcal、四項宏量營養素及纖維以 g、鈉以 mg 顯示。

食譜中的「個、隻、片、湯匙、茶匙、束、盒」需要用平均份量估算；食材品牌、可食部位、實際烹調吸油與醬汁剩餘量亦會造成差異。因此介面會明確標示「估算」，數值只供一般飲食參考，不是營養標籤或醫療建議。

## 配對覆蓋與缺值處理

目前資料庫包含 148 個 USDA SR Legacy 食材 profile，對應 142 個不同 FDC 食物記錄；本輪新增的 16 個 profile 直接從官方 SR Legacy CSV 取得六項指定營養值。清水採用 FDC 173647（飲用自來水），一般「豆芽」以 FDC 169957（生綠豆芽）作近似代表。接近但不完全相同的品種、品牌或加工形態會標記為通用近似配對，並在詳情介面列出。

若找不到可靠資料或 USDA 記錄缺少其中一項營養素，該食材不會被假設為零值，而會列為未配對並排除於數值合計。例如現有食譜的食用級石膏粉，以及缺少膳食纖維欄位的栗子記錄，均不會以不完整數值冒充完整估算。

## 來源連結

- [USDA FoodData Central — Downloadable Data](https://fdc.nal.usda.gov/download-datasets)
- [USDA FoodData Central — Foundation Foods Documentation](https://fdc.nal.usda.gov/Foundation_Foods_Documentation)
- [USDA FoodData Central — API Guide and Licensing](https://fdc.nal.usda.gov/api-guide)
