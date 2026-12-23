# 履歷專案相本

直接雙擊 `index.html`，或在專案根目錄執行 `python3 -m http.server 8000 --bind 127.0.0.1`，瀏覽 http://127.0.0.1:8000/ 。全站使用相對路徑和傳統 script，無須建置或連接外部 API。

## 閱讀方式

- 從桌面物件、相本底片、首頁成果或案例索引進入。左右方向鍵翻頁，Esc 關閉。手機可上下捲動閱讀，底部按鈕翻頁。
- 目前有八案共 35 個跨頁，含八張完成照。按「收進相本」才會收藏，點彩色照片重讀。
- 進度儲存在瀏覽器 localStorage 的 `pm-portfolio-album-v2`。本機檔案、預覽伺服器與公開網站各自儲存。瀏覽器限制本機儲存時，進度只在本次開啟有效。
- 此版省略個人姓名、信箱及社群連結。公開前請檢查文字、替代文字、檔案中繼資料和提交署名。情境插畫僅供示意。

## 編輯與新增案例

1. 在 `projects.js` 更新 `projectOrder` 和 `outcomes`。識別碼決定檔名、收藏紀錄和位置，請保持穩定。
2. 完整案例參考 `cases/pch.js`、`cases/stage.js`。每個 pages 項目都有導覽 label、版型 type 及左右兩個 sides。caption、scene、title、copy、note 分別是頁眉、圖說、標題、正文、附註。紀實頁使用 entries。photo 自動產生完成照。
3. 短篇可複製 `cases/payee.js`，使用 story 函式。comparison 和 turn 各兩面，insight 是兩則紀實筆記，record 依 STAR 順序填寫。cell 0–5 對應完成照編號 2–7。新增不同圖組請改用完整案例設定。
4. image 可指定相對路徑、`plan:第一步|第二步|第三步` 或 `note:摘要`。圖集代碼如 `before:0` 對應 `images/prints/before-0.webp`。四張原圖集已依左上至右下拆分為獨立 496 × 326 圖片，首頁使用 `images/thumbs` 的 248 × 163 縮圖。原始圖集另存於來源專案。四段機臺 GIF 位於 `images/pch`。
5. 短篇物件使用 `images/objects/識別碼.svg`。完整案例 icon 可用 stopwatch、ticket 或相對路徑。共用行為在 app.js，版面在 style.css。

## 驗證與發布

執行 `git diff --check` 及 `node --check app.js`。如已安裝 Playwright 與 Chromium，執行 `node tests/album.cjs` 測試離線版，或 `node tests/album.cjs http://127.0.0.1:8000/ /tmp` 測試預覽並輸出截圖。可用環境變數 CHROME_BIN 指向已安裝的 Chromium。測試涵蓋六種尺寸、八案、快速翻頁、觸控模擬、減少動態效果、收藏與重新整理。

GitHub Pages 使用 GitHub Actions。推送 main 後，`.github/workflows/pages.yml` 只打包 index.html、style.css、projects.js、app.js、cases 和 images。儲存庫本身為公開，請勿提交私人資料。
