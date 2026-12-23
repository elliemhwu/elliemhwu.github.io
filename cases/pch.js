projects.pch = {
  title: '華冠機電｜PCH 測試自動化',
  period: '2026.09 – 12',
  icon: 'stopwatch',
  theme: 'pch',
  pages: [
    {
      type: 'manual',
      label: '人工操作',
      sides: [
        {
          caption: 'BEFORE　01　定時切換壓力',
          scene: '操作員同時啟動碼錶與資料採集，再起身到機臺按下 Full Press。',
          image: 'images/pch/PCH-before.gif',
          title: '第 60 秒，得趕到機臺前',
          copy: '兩分鐘的測試，第一分鐘要到機臺切換壓力，第二分鐘要回電腦停止採集、匯出資料並製圖。',
          note: '每週十多次，每次往返約 10–20 步。'
        },
        {
          caption: 'BEFORE　02　人工抄錄',
          scene: '操作員盯著碼錶，每五秒把儀表讀值輸入 Excel。',
          image: 'images/pch/PCH-Excel.gif',
          title: '每 5 秒抄一筆，五輪約 120 筆',
          copy: '另一項測試要一邊切換壓力，一邊把讀值打進 Excel。連做五輪，整整 10 分鐘都得盯著儀表。',
          note: '每輪 120 秒 ÷ 5 秒 × 5 輪，估計共 120 筆。'
        }
      ]
    },
    {
      type: 'comparison',
      label: '跨夜排程',
      sides: [
        {
          caption: 'BEFORE　03　隔日接手',
          scene: '工件靜置過夜，隔天才啟動測試。成功時人工記錄，失敗時重新開始。',
          image: 'images/pch/PCH-overnight-closeup.gif',
          title: '天亮了，機臺還在等人',
          copy: '工件要在指定壓力下靜置 8–16 小時。即使半夜就滿足條件，也得等人回來啟動測試，才知道是否需要重來。'
        },
        {
          caption: 'AFTER　自動採集與續測',
          scene: '操作員啟動排程後離席，夜間靜置到時自動續測，清晨已產出報表。',
          image: 'images/pch/PCH-after.gif',
          title: '天亮了，結果已經在等人',
          copy: '程式接手計時、壓力切換、採集與製圖。排程在靜置結束後自動續測，順利時能在上班前產出 Excel 報表。',
          note: '畫面為成功情境示意。測試失敗仍需重來。'
        }
      ]
    },
    {
      type: 'product',
      label: '產品設計',
      sides: [
        {
          caption: 'PRODUCT DESIGN　01　測試項目',
          scene: '設定示意｜單項測試設定，保留參數欄位與執行入口',
          image: "plan:單項測試|設定壓力與時間|獨立執行",
          title: '同一種測試，換條件就能再用',
          copy: '我把第二臺機臺的三種測試拆成可獨立執行的項目。操作員能依產品需求調整參數，只跑這次需要的測試。'
        },
        {
          caption: 'PRODUCT DESIGN　02　排程編排',
          scene: '設定示意｜常用排程，呈現靜置時間、測試順序與啟動按鈕',
          image: "plan:選擇測試順序|靜置 8–16 小時|自動續測",
          title: '單項能跑，整套也能自己排',
          copy: '操作員可以把測試項目組成常用排程，自訂靜置多久、接著做哪一項。下次遇到相同流程，選好排程就能一鍵啟動。',
          note: '目前兩臺機臺各有一套程式。共用管理介面仍在規劃中。'
        }
      ]
    },
    {
      type: 'turn',
      label: '關鍵轉折',
      sides: [
        {
          caption: 'THE TURNING POINT　／　現場觀察',
          scene: '機臺旁，操作員示範原流程，我拿著筆記本跟著走',
          image: "theatre:6",
          title: '怎麼讓人看見還沒用過的工具？',
          copy: '大家早已習慣手動測試，直接問想改什麼，很難得到具體答案。我跟著操作員工作，挑出每週重複十多次的兩分鐘測試，把整段流程做成一顆按鈕。'
        },
        {
          caption: 'THE TURNING POINT　／　共同定義需求',
          scene: '操作員拿出第二臺機臺的測試紀錄，指著畫面和我討論',
          image: "theatre:7",
          title: '一次示範，帶出第二臺改造',
          copy: '看完示範，現場主動提出第二臺機臺的改造需求。我請他們逐步拆解測試，確認哪些動作可以合併、哪些必須獨立、哪些參數要留給人決定。'
        }
      ]
    },
    {
      type: 'record',
      label: '專案紀實',
      sides: [
        {
          caption: '2026.09 – 12　／　專案規劃與需求引導',
          scene: '操作面板草圖｜啟動、測試就緒、關機',
          image: "plan:啟動|就緒|關機",
          entries: [
            { title: 'S　現場', copy: '同一產品在不同機臺測試。人員負責計時、抄錄和跨日交接，報表還要反覆複製貼上。' },
            { title: 'T　任務', copy: '我主導測試自動化，從機臺控制做到產出報表，沿用團隊熟悉的 Excel 與 Google Drive。' }
          ]
        },
        {
          caption: 'PLC　／　C#・WPF　／　Excel',
          scene: '交付草圖｜第一臺單鍵原型、第二臺三項測試與排程',
          image: "plan:單鍵示範|三項獨立測試|整合排程驗收",
          entries: [
            { title: 'A　推進', copy: '第一臺沿用既有 PLC 驗證構想。第二臺由團隊改造機構與電路，我重寫 PLC、開發 WPF，依中途展示回饋調整後整合排程。' },
            { title: 'R　成果', copy: '兩臺機臺共完成四項測試自動化。第一臺約 30 次啟停按鍵操作整合為啟動、就緒、關機三鍵。第二臺完成可自訂排程並通過驗收。' }
          ]
        }
      ]
    }
  ],
  photo: {
    scene: '清晨的測試機臺、已產出的報表與桌角閒置的紅色碼錶',
    image: "album:0",
    thumbnail: '機臺與報表'
  }
};
