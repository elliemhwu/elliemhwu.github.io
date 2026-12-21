# 吳孟樺｜專案相本

用瀏覽器開啟 index.html。修改檔案後重新整理即可，無須安裝套件、編譯或啟動伺服器。請保留整個資料夾。瀏覽器若限制本機儲存，收集進度只在當次開啟期間有效。

## 編輯內容

- cases/pch.js 和 cases/stage.js 各自代表一個案例。保留第一行的 projects["識別碼"] 及結尾分號。
- pages 每個項目是一個跨頁。label 是導覽名稱，type 可選 comparison、turn、record。每個跨頁的 sides 依序是左、右兩頁。
- caption 為頁眉，scene 是插圖說明，image 留空時顯示色塊。文字可填 title、copy、note，紀實頁可用 entries 放多組標題與段落。
- photo 是最後的跨頁完成照，thumbnail 是未放照片時的小格文字。完成照由程式自動加入。
- 圖檔路徑從 index.html 起算，例如 images/pch/01.webp。圖片載入失敗會顯示原本的文字。
- icon 可用 stopwatch、ticket 或相對圖片路徑。空字串會顯示小格文字。theme 可沿用 pch（墨綠）或 stage（酒紅）。

## 新增案例

1. 複製 cases/pch.js 為 cases/joyful.js，把第一行改為 projects["joyful"] = {，編輯內容。
2. 在 projects.js 的 projectOrder 加入 'joyful'。建議使用英數字與短橫線，識別碼必須唯一且與檔名一致。順序決定相本位置。
3. 重新整理，檢查桌面物件、導覽、完成照及回看。已收集的案例可直接點相片。
4. 用 git diff 查看修改，git add cases projects.js 後以 git commit -m "Add Joyful Harvest" 記錄版本。若有新增圖片也要將圖片加入 Git。

## 共用畫面

index.html 是固定入口。app.js 處理渲染、翻頁、收集及物件繪製，style.css 控制相本版面。GitHub Pages 可直接使用儲存庫根目錄。
