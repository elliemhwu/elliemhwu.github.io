projects["stage"] = {
  "title": "聖誕互動劇場｜現場播控整合",
  "period": "2026.12",
  "icon": "ticket",
  "theme": "stage",
  "pages": [
    {
      "type": "comparison",
      "label": "成果一",
      "sides": [
        {
          "caption": "BEFORE　／　原備案",
          "scene": "從播控席望向舞台，筆電上疊著三個視窗",
          "image": "theatre:0",
          "title": "3 處操作",
          "copy": "原備案要切出簡報、在瀏覽器開互動網頁，再從資料夾播放背景音樂。"
        },
        {
          "caption": "AFTER　／　實際交付",
          "scene": "同一個播控席，簡報投影在舞台後方，觀眾舉起手機",
          "image": "theatre:1",
          "title": "1 份簡報",
          "copy": "正式演出時，播控人員在 PowerPoint 裡就能播放影片、音樂，並帶觀眾進入互動網頁。"
        }
      ]
    },
    {
      "type": "comparison",
      "label": "成果二",
      "sides": [
        {
          "caption": "BEFORE　／　原流程",
          "scene": "舞台側邊，一手拿碼錶，一手拿提示單",
          "image": "theatre:2",
          "title": "最後 10 秒，靠人對時",
          "copy": "每支影片開始前，我得先確認片長，跟播控同步按錶，再提醒前台和燈控準備。"
        },
        {
          "caption": "AFTER　／　實際交付",
          "scene": "手機顯示倒數，背景是候場演員與燈控席",
          "image": "theatre:3",
          "title": "切到影片頁，即刻倒數",
          "copy": "我加了自動讀取片長的倒數程式。看一眼手機，就知道何時該提醒前台與燈控。"
        }
      ]
    },
    {
      "type": "turn",
      "label": "關鍵轉折",
      "sides": [
        {
          "caption": "THE TURNING POINT　／　起點",
          "scene": "節目負責人展示影片與互動原型，月曆圈著演出日",
          "image": "theatre:4",
          "title": "演出日期已定，整合才開始",
          "copy": "節目負責人沒有程式背景，已做出影片與即時互動原型。她臨時找我協助時，能一起測試和彩排的時間都很有限。"
        },
        {
          "caption": "THE TURNING POINT　／　決策",
          "scene": "兩人並肩試播，桌上有時鐘和雙電腦導播備案草圖",
          "image": "theatre:5",
          "title": "先給關鍵技術 2 小時",
          "copy": "我和負責人約定試作時限，先驗證簡報內的即時互動。若行不通，就用雙電腦和導播機。確認可行後，再利用每次彩排補齊播放與提示功能。",
          "note": "2 小時為試作時限。"
        }
      ]
    },
    {
      "type": "record",
      "label": "專案紀實",
      "sides": [
        {
          "caption": "2026.12　技術可行性評估、播放整合、現場協調",
          "scene": "禮堂電腦的增益集與同步中斷示意",
          "image": "theatre:8",
          "entries": [
            {
              "title": "S　現場",
              "copy": "原型移到禮堂後，PowerPoint 2013 增益集使用的 IE 環境無法同步。負責人的筆電播放又會卡頓。"
            },
            {
              "title": "T　任務",
              "copy": "在演出前找到能穩定播放、支援即時互動的設備，讓播控人員能在同一份簡報完成轉場。"
            }
          ]
        },
        {
          "caption": "PowerPoint · Web Add-in · Firebase · 手機倒數",
          "scene": "借用筆電、備用電腦與手機倒數的配置",
          "image": "plan:借用相容筆電|保留原機備援|手機倒數提示",
          "entries": [
            {
              "title": "A　行動",
              "copy": "我排查版本差異，借到能順暢播放 1.13 GB 簡報的相容筆電，保留原電腦備用。團隊更新簡報，我再加入手機倒數。"
            },
            {
              "title": "R　成果",
              "copy": "正式演出順利完成。播控全程使用一份簡報，我依手機倒數協調前台與燈控，省去逐支影片手動對時。"
            }
          ]
        }
      ]
    }
  ],
  "photo": {
    "scene": "觀眾席望向舞台，演員站在螢光紅色十字架前，台下亮著手機",
    "image": "album:1",
    "thumbnail": "舞台與十字架"
  }
};
