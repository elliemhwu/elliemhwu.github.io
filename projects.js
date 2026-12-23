// The order determines album positions. IDs are also local storage keys.
const projectOrder = ['pch','stage','payee','signage','clock','deploy','radio','release'];
const projects = Object.create(null);

// Short stories share the same editorial structure, not the same text.
function story(id, data) {
  const { title, period, theme, icon, comparison, turn, record, tools, photo } = data;
  const side = (caption, [title,copy,scene,image,note]) => ({caption,title,copy,scene,image,note});
  const entry = (title,copy) => ({title,copy});
  const index = data.cell;
  projects[id] = {
    title, period, theme, icon: 'images/objects/' + id + '.svg', short: icon,
    pages: [
      {type:'comparison', label:'前後對照', sides:[
        side('BEFORE　／　原先',comparison[0]), side('AFTER　／　改變',comparison[1])
      ]},
      {type:'turn', label:'關鍵轉折', sides:[
        side('THE TURNING POINT　／　限制',turn[0]),side('THE TURNING POINT　／　決策',turn[1])
      ]},
      {type:'record', label:'專案紀實', sides:[
        {caption:period+'　／　'+data.role, scene:'專案筆記', image:'note:'+data.insight[0],
         entries:[entry('S　現場',record[0]),entry('T　任務',record[1])]},
        {caption:tools,scene:'交付筆記',image:'note:'+data.insight[1],
         entries:[entry('A　行動',record[2]),entry('R　成果',record[3])]}
      ]}
    ],
    photo:{scene:photo,thumbnail:icon,image:'album:'+(index+2)}
  };
}

// Short, independently readable outcomes for the index and the desk.
const outcomes = {
  pch: '機臺啟停約 30 次按鍵，整合成 3 個功能入口',
  stage: '原備案切換 3 處，正式演出用 1 份簡報',
  payee: '不搬動各國資料，管理者就能在同一頁搜尋收款人',
  signage: '約 200 筆素材，列表載入從約 2 分鐘縮短到 3 秒內',
  clock: '新打卡記錄地點，舊紀錄保留原始時差',
  deploy: '一支腳本完成安裝、載入映像和啟動服務',
  radio: '彙整志工時數，兩週原估約 20 小時，實際約 2 小時',
  release: '跨平台更新從 Appflow 改接 Capgo，進入內部測試'
};
