projects["pch"] = {
  "title": "華冠機電｜PCH 測試自動化",
  "period": "2026.09 – 12",
  "icon": "stopwatch",
  "theme": "pch",
  "pages": [
    {
      "type": "comparison",
      "label": "成果一",
      "sides": [
        {
          "caption": "BEFORE　／　原流程",
          "scene": "操作員對照壓力表，按碼錶逐筆輸入 Excel",
          "image": "",
          "title": "約 120 次人工登錄",
          "copy": "每 5 秒記一筆，每輪 2 分鐘，連做 5 輪。",
          "note": "依原採集頻率估算，每輪約 24 筆。"
        },
        {
          "caption": "AFTER　／　實際交付",
          "scene": "同一張空椅子，螢幕上已畫出壓力曲線",
          "image": "",
          "title": "1 鍵完成五輪",
          "copy": "程式控制壓力變化，自動採集數據、匯出 Excel 並製圖。"
        }
      ]
    },
    {
      "type": "comparison",
      "label": "成果二",
      "sides": [
        {
          "caption": "BEFORE　／　原流程",
          "scene": "傍晚的機臺與紙條，註記隔天要接著做的測試",
          "image": "",
          "title": "靜置 8–16 小時",
          "copy": "等到隔天，操作員回到機臺前，手動啟動後續測試。"
        },
        {
          "caption": "AFTER　／　實際交付",
          "scene": "清晨的同一臺機器，排程已進入下一項測試",
          "image": "",
          "title": "3 種測試，1 組排程",
          "copy": "操作員可自行組合測試。靜置時間一到，系統就接著執行下一項。"
        }
      ]
    },
    {
      "type": "turn",
      "label": "關鍵轉折",
      "sides": [
        {
          "caption": "THE TURNING POINT　／　起點",
          "scene": "機臺前，我拿著筆記本，操作員示範原有流程",
          "image": "",
          "title": "怎麼問出還沒想到的需求？",
          "copy": "現場人員熟悉手動操作，談到自動化，很難說出想改哪一步。我跟著他們工作，挑出每週重複十多次的兩分鐘測試。"
        },
        {
          "caption": "THE TURNING POINT　／　決策",
          "scene": "同一群人圍著單鍵原型，拿出測試紀錄討論",
          "image": "",
          "title": "第一次示範，帶出第二案",
          "copy": "我把計時、切換壓力到製圖做成一顆按鈕。看完示範，現場主動提出第二臺機臺改造。我再和他們逐步確認哪些操作可合併、哪些參數要自己設定。"
        }
      ]
    },
    {
      "type": "record",
      "label": "專案紀實",
      "sides": [
        {
          "caption": "2026.09 – 12　專案規劃、需求引導、PLC 與桌面程式開發",
          "scene": "機械手臂與啟動、就緒、關機三鍵",
          "image": "",
          "entries": [
            {
              "title": "S　現場",
              "copy": "測試分散在機臺和電腦之間，操作員得盯著時間、抄錄數據，再手動製圖。"
            },
            {
              "title": "T　任務",
              "copy": "讓測試從啟動到產出報表都能自動執行，沿用團隊熟悉的 Excel 與 Google Drive。"
            }
          ]
        },
        {
          "caption": "PLC · C# / WPF · Excel · Google Drive",
          "scene": "PLC 階梯圖與三張可排列的測試卡",
          "image": "",
          "entries": [
            {
              "title": "A　行動",
              "copy": "我先在既有 PLC 上驗證單鍵操作。第二臺由團隊改造機構與電路，我重寫 PLC、開發 WPF 程式，依中途展示的回饋修正，再整合排程。"
            },
            {
              "title": "R　成果",
              "copy": "兩臺機臺共完成四項測試自動化。啟停約 30 次按鍵操作，整合為啟動、就緒、關機三個入口。完整排程通過現場驗收。"
            }
          ]
        }
      ]
    }
  ],
  "photo": {
    "scene": "清晨的測試機臺與完成的報表，紅色碼錶收進抽屜",
    "image": "",
    "thumbnail": "機臺與報表"
  }
};
