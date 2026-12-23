const dialog = document.querySelector('dialog');
const get = id => document.getElementById(id);
const nav = dialog.querySelector('nav');
const storageKey = 'pm-portfolio-album-v2';
const collected = new Set();
let projectId;
let page;
let opener;

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function placePhoto(id) {
  collected.add(id);
  const slot = document.querySelector('[data-photo="' + id + '"]');
  slot.querySelector('.proof')?.remove();
  slot.setAttribute('aria-label','重讀　'+projects[id].title);
  slot.classList.add('filled');
  const photo = projects[id].photo;
  const frame = slot.querySelector('.photo');
  frame.textContent = photo.thumbnail;
  if (photo.image) addImage(frame, photo.image, photo.scene);
  document.querySelector('[data-project="' + id + '"]').hidden = true;
  updateGuide();
  return slot;
}

function updateGuide() {
  const total = document.querySelectorAll('[data-photo]').length;
  get('progress').textContent = '已收藏　' + collected.size + ' / ' + total;
  const done = collected.size === total;
  get('complete').hidden = !done;
  document.querySelector('.objects').hidden = done;
  get('tour').textContent = done ? '重讀第一案 →' : collected.size ? '繼續翻閱 →' : '從第一案開始 →';
}

function addImage(frame, path, description) {
  if (path.startsWith('note:')) {
    frame.replaceChildren(element('span',path.slice(5),'memo'));
    return;
  }
  if (path.startsWith('plan:')) {
    const steps = element('ol', '', 'plan');
    steps.setAttribute('aria-label',description);
    for (const label of path.slice(5).split('|')) steps.append(element('li',label));
    frame.replaceChildren(steps);
    return;
  }
  const tile = /^(album|theatre|before|after):([0-8])$/.exec(path);
  if (tile) {
    const thumb = tile[1] === 'album' && tile[2] < 8 && frame.matches('.photo,.proof');
    path = (thumb ? 'images/thumbs/' : 'images/prints/') + tile[1] + '-' + tile[2] + '.webp';
  }
  const fallback = frame.textContent;
  const image = new Image();
  image.alt = description;
  image.onerror = () => { frame.textContent = fallback || description; };
  frame.replaceChildren(image);
  image.src = path;
}

function leaf(side) {
  const section = document.createElement('section');
  const frame = element('div', side.scene, 'placeholder');
  if (side.image) addImage(frame, side.image, side.scene);
  const copy = element('div', '', 'copy');
  if (side.title) copy.append(element('h2', side.title));
  if (side.copy) copy.append(element('p', side.copy));
  if (side.note) copy.append(element('aside', side.note));
  for (const entry of side.entries || []) {
    copy.append(element('h3', entry.title), element('p', entry.copy));
  }
  section.append(element('small', side.caption), frame, copy);
  return section;
}

const book = get('book');
let activeTurn;

function endTurn() {
  if (!activeTurn) return;
  const { layers, animations } = activeTurn;
  activeTurn = null;
  animations.forEach(animation => animation.cancel());
  layers.forEach(layer => layer.remove());
}

const pages = book.querySelector('.pages');

function snapshot(source) {
  const copy = source.cloneNode(true);
  copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
  copy.setAttribute('aria-hidden', 'true');
  copy.inert = true;
  const originals = source.querySelectorAll('.copy, .placeholder, .spread');
  copy.querySelectorAll('.copy, .placeholder, .spread').forEach((node, i) => {
    node.dataset.offset = originals[i].dataset.offset || originals[i].scrollTop;
  });
  return copy;
}

function turnPages(previous, direction) {
  const layers = [];
  const animations = [];
  const forward = direction > 0;

  // Each face includes the header and controls, clipped at the same spine.
  function layer(source, side) {
    const copy = snapshot(source);
    copy.classList.add('paper', side);
    book.append(copy);
    copy.querySelectorAll('[data-offset]').forEach(node => {
      node.scrollTop = Number(node.dataset.offset);
    });
    layers.push(copy);
    return copy;
  }

  const mobile = matchMedia('(max-width:700px)').matches;
  if (mobile) {
    const cover = layer(previous, 'full');
    const distance = forward ? '-100%' : '100%';
    animations.push(cover.animate([
      { transform: 'translateX(0)' },
      { transform: 'translateX(' + distance + ')' }
    ], {duration: 360, easing: 'ease-in-out', fill: 'both'}));
  } else {
    const landing = forward ? 'left' : 'right';
    layer(previous, landing);
    const shadow = element('div', '', 'spine-shadow');
    book.append(shadow);
    layers.push(shadow);
    const front = layer(previous, forward ? 'right' : 'left');
    const back = layer(pages, landing);
    const angle = forward ? -180 : 180;
    const timing = {duration: 530, easing: 'cubic-bezier(.38,.12,.38,1)', fill: 'both'};
    for (const [face, start] of [[front, 0], [back, -angle]]) {
      animations.push(face.animate([
        {transform: 'rotateY(' + start + 'deg)', filter: 'brightness(1)'},
        {transform: 'rotateY(' + (start + angle / 2) + 'deg)', filter: 'brightness(.79)'},
        {transform: 'rotateY(' + (start + angle) + 'deg)', filter: 'brightness(1)'}
      ], timing));
    }
    animations.push(shadow.animate([
      {opacity: 0}, {opacity: 1}, {opacity: 0}
    ], timing));
  }
  const turn = {layers, animations};
  activeTurn = turn;
  animations[0].onfinish = () => {
    if (activeTurn === turn) endTurn();
  };
}

window.addEventListener('resize', endTurn);

function render(index) {
  const last = projects[projectId].pages.length;
  if (index < 0 || index > last) return;
  if (dialog.open && page === index) return;
  endTurn();
  const direction = index - page;
  page = index;
  const project = projects[projectId];
  const target = get('spread');
  const previous = dialog.open && direction && !matchMedia('(prefers-reduced-motion: reduce)').matches
    ? snapshot(pages) : null;
  target.replaceChildren();
  const config = project.pages[index];
  target.className = 'spread ' + (config?.type || 'finish');
  if (config) {
    get('count').textContent = [index + 1, last].map(n => String(n).padStart(2, '0')).join(' / ');
    target.append(...config.sides.map(leaf));
  } else {
    get('count').textContent = '完成照';
    target.append(leaf({
      ...project.photo, title: project.title, copy: outcomes[projectId], caption: '完成照　／　' + project.period
    }));
  }
  [...nav.children].forEach((button, i) => button.setAttribute('aria-current', String(page === i)));
  get('prev').disabled = page === 0;
  get('next').textContent = page < last - 1 ? '→' : page === last - 1 ? '看完成照 →' : collected.has(projectId) ? '回到桌面' : '收進相本';
  get('next').setAttribute('aria-label', page < last - 1 ? '下一頁' : get('next').textContent);
  dialog.scrollTop = 0;
  target.scrollTop = 0;
  if (previous) turnPages(previous, direction);
  // Warm only the next pair of animations, after the case has been opened.
  if (!navigator.connection?.saveData) {
    for (const side of project.pages[index + 1]?.sides || []) {
      if (side.image?.endsWith('.gif')) {
        const next = new Image();
        next.fetchPriority = 'low';
        next.src = side.image;
      }
    }
  }
}

function openProject(id, button) {
  opener = button;
  projectId = id;
  const project = projects[id];
  dialog.dataset.theme = project.theme;
  get('case-title').textContent = project.title;
  nav.replaceChildren();
  project.pages.forEach(({label}, index) => {
    const link = element('button', label);
    link.onclick = () => render(index);
    nav.append(link);
  });
  render(0);
  dialog.showModal();
}

function buildDesk(ids) {
  const album = document.querySelector('.album');
  const objects = document.querySelector('.objects');
  for (const id of ids) {
    const project = projects[id];
    const slot = element('button', '', 'slot');
    slot.dataset.photo = id;
    const proof = element('span', '', 'proof');
    if (project.photo.image) addImage(proof, project.photo.image, '');
    slot.append(proof);
    slot.dataset.number = String(album.children.length + 1).padStart(2,'0');
    slot.setAttribute('aria-label', project.title);
    slot.append(element('span', '', 'photo'));
    slot.onclick = () => openProject(id, slot);
    album.append(slot);

    const button = element('button', '', 'object');
    button.dataset.project = id;
    button.setAttribute('aria-label', project.title);
    const icon = project.icon;
    if (icon === 'stopwatch' || icon === 'ticket') {
      const canvas = element('canvas', '', icon);
      canvas.width = icon === 'ticket' ? 660 : 440;
      canvas.height = icon === 'ticket' ? 330 : 520;
      button.append(canvas);
      if (icon === 'ticket') drawTicket(canvas);
      else drawStopwatch(canvas);
    } else {
      const frame = element('span', project.photo.thumbnail, 'custom-icon');
      if (icon) addImage(frame, icon, project.title);
      button.append(frame);
    }
    button.append(element('span', project.short || (id === 'pch' ? '測試自動化' : '聖誕劇場'), 'tag'));
    button.append(element('span', project.title, 'tooltip'));
    button.onclick = () => openProject(id, button);
    objects.append(button);
  }
  const count = Math.max(8, Math.ceil(ids.length / 2) * 2);
  while (album.children.length < count) album.append(element('span', '', 'slot'));
  objects.classList.toggle('many', ids.length > 2);
}

get('prev').onclick = () => render(page - 1);
get('next').onclick = () => {
  if (page < projects[projectId].pages.length) return render(page + 1);
  opener = placePhoto(projectId);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...collected]));
  } catch {
    // File previews may restrict persistent storage.
  }
  dialog.close();
};
dialog.onkeydown = event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    render(page + (event.key === 'ArrowRight' ? 1 : -1));
  }
};
get('close').onclick = () => dialog.close();
dialog.onclose = () => {
  endTurn();
  opener.focus({preventScroll:true});
};
function buildIndex(ids) {
  for (const trigger of [get('about'),get('browse')]) {
    trigger.onclick = () => {
      const panel = get(trigger.getAttribute('aria-controls'));
      const show = panel.hidden;
      for (const button of document.querySelectorAll('.links button')) {
        const active = button === trigger && show;
        get(button.getAttribute('aria-controls')).hidden = !active;
        button.setAttribute('aria-expanded', String(active));
      }
    };
  }
  ids.forEach((id,i) => {
    const project = projects[id];
    const jump = element('button');
    jump.dataset.jump = id;
    jump.append(element('em', String(i+1).padStart(2,'0')), element('strong',project.title),
      element('span',outcomes[id] || project.period));
    jump.onclick = () => openProject(id,jump);
    get('entries').append(jump);
  });
  for (const id of ['pch','signage']) {
    if (!ids.includes(id)) continue;
    const link = element('button',outcomes[id] + ' ↗');
    link.onclick = () => openProject(id, link);
    document.querySelector('.highlights').append(link);
  }
  for (const id of ['pch','payee','signage']) {
    if (!ids.includes(id)) continue;
    const project = projects[id];
    const li = element('li');
    const link = element('button',project.period+'　'+project.title+' ↗');
    link.onclick = () => openProject(id,link);
    li.append(link);
    get('history').append(li);
  }
}

async function start() {
  const ids = [...new Set(projectOrder)];
  await Promise.all(ids.map(id => new Promise(resolve => {
    const script = document.createElement('script');
    script.onload = script.onerror = resolve;
    script.src = './cases/' + id + '.js';
    document.head.append(script);
  })));
  const loaded = ids.filter(id => projects[id]?.pages?.length && projects[id].photo);
  const missing = ids.filter(id => !loaded.includes(id));
  if (missing.length) {
    get('album-status').className = 'load-error';
    get('album-status').textContent = '請檢查案例設定檔：' + missing.join(', ');
  }
  buildDesk(loaded);
  buildIndex(loaded);
  get('tour').disabled = !loaded.length;
  get('tour').onclick = () => openProject(loaded.find(id => !collected.has(id)) || loaded[0], get('tour'));
  updateGuide();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) saved.filter(id => loaded.includes(id)).forEach(placePhoto);
  } catch {
    // File previews may restrict persistent storage.
  }
}

function drawStopwatch(canvas) {
  const ctx = canvas.getContext('2d');
  const ink = '#302723';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6;
  function disc(x,y,r,color) {
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.stroke();
  }
  ctx.translate(220,300);
  ctx.beginPath();
  ctx.arc(0,-239,51,0,Math.PI*2);
  ctx.lineWidth = 17;
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#c7aa7a';
  ctx.stroke();
  ctx.strokeStyle = ink;
  for (const angle of [0,.76]) {
    ctx.save();
    ctx.rotate(angle);
    ctx.fillStyle = angle ? '#a74632' : '#b0976d';
    ctx.fillRect(-28,-252,56,57);
    ctx.strokeRect(-28,-252,56,57);
    ctx.lineWidth = 3;
    for(let x=-20;x<=20;x+=10) ctx.strokeRect(x,-248,1,26);
    ctx.restore();
  }
  disc(0,0,207,'#983e2d');
  disc(0,0,192,'#c98c58');
  disc(0,0,179,'#f2e5c4');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 31px Georgia';
  ctx.fillStyle = ink;
  for(let i=0;i<60;i++) {
    ctx.save();
    ctx.rotate(i*Math.PI/30);
    ctx.fillRect(-2,-168,i%5 ? 3 : 6,i%5 ? 11 : 22);
    ctx.translate(0,-123);
    ctx.rotate(-i*Math.PI/30);
    if(i%5===0) ctx.fillText(i || 60,0,0);
    ctx.restore();
  }
  ctx.lineWidth = 3;
  disc(0,61,34,'#dec9a0');
  ctx.beginPath();
  ctx.moveTo(0,61);
  ctx.lineTo(-12,39);
  ctx.stroke();
  ctx.rotate(.52);
  ctx.fillStyle = '#a53625';
  ctx.beginPath();
  ctx.moveTo(0,-159);
  ctx.lineTo(7,40);
  ctx.lineTo(-7,40);
  ctx.fill();
  disc(0,0,12,'#d4aa67');
}

function drawTicket(canvas) {
  const ctx = canvas.getContext('2d');
  const red = '#7a2d2b';
  ctx.fillStyle = '#efd59f';
  ctx.strokeStyle = red;
  ctx.lineWidth = 6;
  ctx.fillRect(6,6,648,318);
  ctx.strokeRect(20,20,620,290);
  ctx.lineWidth = 2;
  ctx.strokeRect(30,30,600,270);
  ctx.fillStyle = red;
  ctx.fillRect(42,42,440,246);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f6dda4';
  ctx.font = 'bold 31px Georgia';
  ctx.fillText('✦   CHRISTMAS   ✦',262,100);
  ctx.font = 'bold 76px Georgia';
  ctx.fillText('THEATRE',262,186);
  ctx.font = '28px Georgia';
  ctx.fillText('—   ADMIT ONE   —',262,248);
  ctx.save();
  ctx.translate(582,165);
  ctx.rotate(-Math.PI/2);
  ctx.fillStyle = red;
  ctx.font = 'bold 37px monospace';
  ctx.fillText('No. 1225',0,0);
  ctx.restore();
  ctx.globalCompositeOperation = 'destination-out';
  for (const x of [6,654]) {
    ctx.beginPath();
    ctx.arc(x,165,32,0,Math.PI*2);
    ctx.fill();
  }
  for(let y=6;y<330;y+=16) {
    ctx.beginPath();
    ctx.arc(510,y,5,0,Math.PI*2);
    ctx.fill();
  }
}
start();
