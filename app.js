import { projects } from './projects.js';

const dialog = document.querySelector('dialog');
const get = id => document.getElementById(id);
const nav = dialog.querySelector('nav');
const labels = ['成果一', '成果二', '關鍵轉折', '專案紀實'];
const phases = ['S　現場', 'T　任務', 'A　行動', 'R　成果'];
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
  slot.disabled = false;
  slot.classList.add('filled');
  slot.querySelector('.photo').textContent = projects[id].thumbnail;
  document.querySelector('[data-project="' + id + '"]').hidden = true;
  return slot;
}

function leaf(label, illustration) {
  const section = document.createElement('section');
  section.append(element('small', label), element('div', illustration, 'placeholder'));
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
  const originals = source.querySelectorAll('.copy, .placeholder');
  copy.querySelectorAll('.copy, .placeholder').forEach((node, i) => {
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
  if (mobile || previous.querySelector('.finish') || pages.querySelector('.finish')) {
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
  if (index < 0 || index > 4) return;
  if (dialog.open && page === index) return;
  endTurn();
  const direction = index - page;
  page = index;
  const project = projects[projectId];
  const target = get('spread');
  const previous = dialog.open && direction && !matchMedia('(prefers-reduced-motion: reduce)').matches
    ? snapshot(pages) : null;
  target.replaceChildren();
  target.className = ['comparison', 'comparison', 'turn', 'record', 'finish'][page];
  get('count').textContent = page === 4 ? '完成照' : '0' + (page + 1) + ' / 04';
  if (page < 3) {
    const captions = page === 2 ? ['THE TURNING POINT　／　起點', 'THE TURNING POINT　／　決策'] :
      [projectId === 'stage' && page === 0 ? 'BEFORE　／　原備案' : 'BEFORE　／　原流程', 'AFTER　／　實際交付'];
    project.spreads[page].forEach(([scene, title, copy, note], side) => {
      const section = leaf(captions[side], scene);
      section.append(element('h2', title), element('p', copy));
      if (note) section.append(element('aside', note));
      target.append(section);
    });
  } else if (page === 3) {
    project.sketches.forEach((scene, side) => {
      const section = leaf(side ? project.tools : project.period + '　' + project.role, scene);
      for (const i of [side * 2, side * 2 + 1]) {
        section.append(element('h3', phases[i]), element('p', project.record[i]));
      }
      target.append(section);
    });
  } else {
    const photo = leaf('完成照　／　' + project.period, project.photo);
    photo.append(element('h2', project.title));
    target.append(photo);
  }
  for (const section of target.children) {
    const copy = element('div', '', 'copy');
    copy.append(...[...section.children].slice(2));
    section.append(copy);
  }
  target.classList.add('spread');
  [...nav.children].forEach((button, i) => button.setAttribute('aria-current', String(page === i)));
  get('prev').disabled = page === 0;
  get('next').textContent = page < 3 ? '→' : page === 3 ? '看完成照 →' : collected.has(projectId) ? '回到桌面' : '收進相本';
  get('next').setAttribute('aria-label', page < 3 ? '下一頁' : get('next').textContent);
  dialog.scrollTop = 0;
  if (previous) turnPages(previous, direction);
}

labels.forEach((label, index) => {
  const button = element('button', label);
  button.onclick = () => render(index);
  nav.append(button);
});

for (const button of document.querySelectorAll('[data-project],[data-photo]')) {
  button.onclick = () => {
    opener = button;
    projectId = button.dataset.project || button.dataset.photo;
    dialog.dataset.theme = projectId;
    get('case-title').textContent = projects[projectId].title;
    render(0);
    dialog.showModal();
  };
}
get('prev').onclick = () => render(page - 1);
get('next').onclick = () => {
  if (page < 4) return render(page + 1);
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
  opener.focus();
};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) saved.filter(id => Object.hasOwn(projects, id)).forEach(placePhoto);
} catch {
  // Start with an empty album when local storage is unavailable.
}

function drawStopwatch() {
  const ctx = document.querySelector('.stopwatch').getContext('2d');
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

function drawTicket() {
  const ctx = document.querySelector('.ticket').getContext('2d');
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
drawStopwatch();
drawTicket();
