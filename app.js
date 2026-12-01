import { notaPerbualan } from "./nota.js?v=15";
import { renderOralCriteria } from "./kriteria-lisan.js?v=1";

const main = document.querySelector('main');
const storageKey = 'teman-lisan-g3.progress.v1';
const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[char]);
let progress = {};
try { progress = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
let bank = [], readings = [];
const checked = id => progress[id]?.done ? 'checked' : '';
const notice = message => {
  const node = document.querySelector('#notice');
  if (node) node.textContent = message;
};
function update(id, changes) {
  progress[id] = {...progress[id], ...changes, visited: Date.now()};
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
  catch { notice('Kemajuan hanya boleh disimpan sementara pada halaman ini.'); }
}
const label = id => progress[id]?.done ? 'Selesai' : progress[id] ? 'Dalam latihan' : 'Belum mula';
function home() {
  const last = [...bank,...readings].filter(row => progress[row.id]).sort((a,b) => progress[b.id].visited-progress[a.id].visited)[0];
  main.innerHTML = '<section class="hero"><div><small>Studio Latihan Lisan Kendiri</small><h1>Apakah yang ingin kamu latih hari ini?</h1><p>Latih bacaan lantang dan cara menyampaikan idea dalam Bahasa Melayu.</p></div><div class="wave" aria-hidden="true">' + '<i></i>'.repeat(9) + '</div></section>' +
    '<div class="paths activity-paths">' +
      '<a class="path" href="#bacaan"><img src="./assets/bacaan-lantang.webp" width="720" height="500" alt=""><div class="path-copy"><h2>Bacaan Lantang</h2><p>Baca petikan dengan sebutan, rentak dan intonasi yang sesuai.</p></div></a>' +
      '<a class="path" href="#perbualan"><img src="./assets/perbualan.webp" width="720" height="500" alt=""><div class="path-copy"><h2>Perbualan</h2><p>Rancang respons, kembangkan isi dan semak jawapan kamu.</p></div></a></div>' +
    (last ? '<p class="resume"><a href="#latihan/' + last.id + '">Sambung latihan · '+escape(last.theme)+'</a></p>' : '');
}
function thumbnail(row, eager = false) {
  return `<img class="set-thumbnail" src="./assets/sets/${row.id}.webp" width="256" height="256" alt="" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}
function cards(rows, compact = false) {
  return rows.map((row, index) => {
    const status = label(row.id);
    const state = progress[row.id]?.done ? 'done' : progress[row.id] ? 'started' : 'new';
    const illustrated = row.year || row.category;
    const meta = row.year
      ? escape((compact ? '' : row.year + ' · ') + row.session.replace(/^Day (\d+)$/i, 'Hari $1') + ' · ' + row.questions.length + ' soalan')
      : row.category ? escape(row.category) + ' · ' + row.wordCount + ' patah perkataan' : 'Petikan naratif';
    return `<a class="entry${illustrated ? ' entry-illustrated' : ''}" id="card-${row.id}" href="#latihan/${row.id}">
      ${illustrated ? thumbnail(row, index < 6) : ''}
      <div class="entry-copy">${compact ? `<h3>${escape(row.theme)}</h3><p class="entry-meta">${meta}</p>` : `<p class="entry-meta">${meta}</p><h2>${escape(row.theme)}</h2>`}</div>
      ${compact ? (state === 'new' ? '' : `<span class="bank-progress ${state}">${status}</span>`) : `<span class="card-state ${state}" aria-label="${status}" role="img" title="${status}"></span>`}
    </a>`;
  }).join('');
}
const filters = {query:'', year:null, status:'', expanded:false};
function list(isConversation) {
  if (!isConversation) {
    const expository = readings.filter(row => row.category);
    const narrative = readings.filter(row => !row.category);
    main.innerHTML = `<section class="bank-header"><a class="back-link" href="#utama">Laman utama</a>
      <h1>Bacaan Lantang</h1><p>Pilih satu daripada ${expository.length} petikan ekspositori untuk berlatih membaca.</p></section>
      <div class="bank set-bank">${cards(expository)}</div>
      <details id="reading-archive" class="reading-archive"><summary>Petikan naratif terdahulu</summary><div class="bank">${cards(narrative)}</div></details>`;
    return;
  }
  const years = [...new Set(bank.map(row => row.year))].sort((a,b) => b-a);
  const latestYear = String(years[0]);
  filters.year ??= latestYear;
  const resume = bank.filter(row => progress[row.id] && !progress[row.id].done)
    .sort((a,b) => (progress[b.id].visited || 0) - (progress[a.id].visited || 0))[0];
  main.innerHTML = `<div class="conversation-bank">
    <section class="bank-header"><h1>Senarai Soalan</h1><p>Latihan perbualan mengikut tahun dan tema.</p></section>
    ${resume ? `<p class="bank-resume"><a href="#latihan/${resume.id}"><strong>Sambung latihan</strong><span>${escape(resume.theme)}</span></a></p>` : ''}
    <div class="bank-controls">
      <label for="query">Cari soalan<input id="query" type="search" placeholder="Contoh: keluarga"></label>
      <label for="year">Tahun<select id="year"><option value="">Semua tahun</option>${years.map(year => `<option>${year}</option>`).join('')}</select></label>
      <details id="progress-filter" class="bank-filter">
        <summary id="filter-summary">Penapis</summary>
        <label for="status">Kemajuan<select id="status"><option value="">Semua status</option><option>Belum mula</option><option>Dalam latihan</option><option>Selesai</option></select></label>
      </details>
    </div>
    <div class="bank-result-header"><h2 id="result-title"></h2><p id="count" role="status"></p><button type="button" id="reset-filters" hidden>Set semula</button></div>
    <div id="results" class="conversation-results"></div>
    <div id="empty-results" class="panel" hidden><h3>Tiada set sepadan</h3><p>Cuba kata kunci lain atau tetapkan semula penapis.</p></div>
  </div>`;

  const queryInput = document.querySelector('#query');
  const yearSelect = document.querySelector('#year');
  const statusSelect = document.querySelector('#status');
  const progressFilter = document.querySelector('#progress-filter');
  const reset = document.querySelector('#reset-filters');
  progressFilter.open = filters.expanded;
  progressFilter.ontoggle = () => { filters.expanded = progressFilter.open; };

  function apply() {
    if (queryInput.value !== filters.query) queryInput.value = filters.query;
    yearSelect.value = filters.year;
    statusSelect.value = filters.status;
    const query = filters.query.trim().toLocaleLowerCase('ms');
    const rows = bank.filter(row =>
      (!filters.year || String(row.year) === filters.year) &&
      (!filters.status || label(row.id) === filters.status) &&
      [row.theme, row.context, ...row.questions].join(' ').toLocaleLowerCase('ms').includes(query));
    document.querySelector('#result-title').textContent = filters.year || 'Semua tahun';
    document.querySelector('#count').textContent = rows.length + ' set';
    document.querySelector('#filter-summary').textContent = filters.status || 'Penapis';
    const groups = new Map();
    for (const row of rows) {
      if (!groups.has(row.year)) groups.set(row.year, []);
      groups.get(row.year).push(row);
    }
    document.querySelector('#results').innerHTML = [...groups].map(([year, group]) =>
      `<section class="bank-year" aria-label="Soalan ${year}">${filters.year ? '' : `<h3 class="bank-year-title">${year}</h3>`}
      <div class="bank-rows">${cards(group, true)}</div></section>`).join('');
    document.querySelector('#empty-results').hidden = rows.length > 0;
    reset.hidden = !filters.query && !filters.status && filters.year === latestYear;
  }

  queryInput.oninput = () => {
    if (!filters.query.trim() && queryInput.value.trim()) filters.year = '';
    filters.query = queryInput.value;
    apply();
  };
  yearSelect.onchange = () => { filters.year = yearSelect.value; apply(); };
  statusSelect.onchange = () => { filters.status = statusSelect.value; apply(); };
  reset.onclick = () => {
    Object.assign(filters, {query:'', year:latestYear, status:'', expanded:false});
    progressFilter.open = false;
    apply();
    queryInput.focus();
  };
  apply();
}
const highlightCategories = [
  ['baku','SEBUTAN BAKU','Hijau'],
  ['english','TERJEMAHAN INGGERIS','Biru'],
  ['syllables','SUKU KATA PANJANG','Merah'],
];
const readingWord = /[\p{L}\p{M}\p{N}]+(?:[-’'][\p{L}\p{M}\p{N}]+)*/gu;

function readingPanel(row) {
  let cursor = 0;
  let passage = '';
  for (const [index, match] of [...row.text.matchAll(readingWord)].entries()) {
    passage += escape(row.text.slice(cursor, match.index));
    passage += `<button type="button" class="reading-word" data-word="${index}" tabindex="${index === 0 ? 0 : -1}">${escape(match[0])}</button>`;
    cursor = match.index + match[0].length;
  }
  passage += escape(row.text.slice(cursor));

  return `<section class="panel">
    ${row.category ? `<header class="reading-header">${thumbnail(row, true)}
      <div><h1>${escape(row.theme)}</h1><p>${escape(row.category)} · ${row.wordCount} patah perkataan</p></div></header>` : '<h2>Petikan latihan asal</h2>'}
    <div class="highlight-layout">
      <fieldset class="highlight-palette"><legend>Penyerlah</legend>
        ${highlightCategories.map(([id,label,color],index) => `<label class="highlight-option tone-${id}">
          <input type="radio" name="highlighter" value="${id}" ${index === 0 ? 'checked' : ''}>
          <span>${label}<small>${color}</small></span>
        </label>`).join('')}
      </fieldset>
      <p class="passage highlight-passage" id="highlight-passage">${passage}</p>
    </div>
    <table class="highlight-table"><caption>Perkataan yang ditandakan</caption><thead><tr><th scope="col">Kategori</th><th scope="col">Perkataan</th></tr></thead>
      <tbody>${highlightCategories.map(([id,label]) => `<tr><th scope="row"><span class="highlight-label tone-${id}">${label}</span></th><td id="marked-${id}"></td></tr>`).join('')}</tbody>
    </table>
    <p id="highlight-feedback" class="sr-only" role="status"></p>
  </section>`;
}

function setupHighlighter(row) {
  const passage = document.querySelector('#highlight-passage');
  const words = [...passage.querySelectorAll('[data-word]')];
  const marks = {...progress[row.id]?.marks};
  const feedback = document.querySelector('#highlight-feedback');
  let focusIndex = 0;

  function refresh() {
    const categories = new Map(highlightCategories.map(([id]) => [id,new Map()]));
    for (const [index, word] of words.entries()) {
      const ids = marks[index] || [];
      word.dataset.tones = ids.join(' ');
      const labels = highlightCategories.filter(([id]) => ids.includes(id)).map(([,label]) => label);
      if (labels.length) word.setAttribute('aria-label', word.textContent + ', ' + labels.join(', '));
      else word.removeAttribute('aria-label');
      for (const id of ids) {
        const category = categories.get(id);
        if (!category) continue;
        const term = word.textContent.toLocaleLowerCase('ms');
        if (!category.has(term)) category.set(term, word.textContent);
      }
    }
    for (const [id, terms] of categories) {
      document.querySelector('#marked-' + id).textContent = [...terms.values()].join(', ') || '—';
    }
  }

  function focusWord(index) {
    words[focusIndex].tabIndex = -1;
    focusIndex = index;
    words[index].tabIndex = 0;
  }

  passage.onclick = event => {
    const word = event.target.closest('[data-word]');
    if (!word) return;
    const index = Number(word.dataset.word);
    const tone = document.querySelector('[name="highlighter"]:checked').value;
    const ids = marks[index] || [];
    const removing = ids.includes(tone);
    if (removing) marks[index] = ids.filter(id => id !== tone);
    else marks[index] = [...ids, tone];
    if (!marks[index].length) delete marks[index];
    focusWord(index);
    update(row.id,{marks});
    refresh();
    const category = highlightCategories.find(([id]) => id === tone)[1];
    feedback.textContent = word.textContent + (removing ? ' dikeluarkan daripada ' : ' ditandakan sebagai ') + category;
  };
  passage.onkeydown = event => {
    const step = {ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[event.key];
    if (!step) return;
    event.preventDefault();
    const index = Math.min(words.length-1,Math.max(0,focusIndex+step));
    focusWord(index);
    words[index].focus();
  };
  refresh();
}

const planFields = [
  ['isi','Isi','Apakah jawapan utama saya?'],
  ['penjelasan','Penjelasan','Mengapa atau bagaimana?'],
  ['contoh','Contoh','Apakah contoh yang menyokong isi saya?'],
  ['kaitan','Kaitan','Bagaimanakah contoh ini menjawab soalan?'],
];
const experienceFields = [
  ['apa','APA','Apakah pengalaman itu?'],
  ['siapa','SIAPA','Siapakah yang terlibat?'],
  ['diMana','DI MANA','Di manakah pengalaman itu berlaku?'],
  ['bila','BILA','Bilakah pengalaman itu berlaku?'],
  ['mengapa','MENGAPA','Mengapakah pengalaman ini bermakna bagi kamu?'],
  ['bagaimana','BAGAIMANA','Bagaimanakah perasaan kamu?'],
];
const reviewFields = [
  ['direct','Jawapan saya menepati kehendak soalan.'],
  ['developed','Saya menerangkan sebab, cara atau kesan dengan jelas.'],
  ['example','Saya menggunakan contoh yang khusus dan relevan.'],
];
function planPanel(plan, hints, legacy, experience) {
  const fields = experience
    ? experienceFields.map(([key, name, prompt]) => [key, name, prompt, ''])
    : planFields.map(([key, name, placeholder]) => [key, name, hints[key], placeholder]);
  const previousPlan = experience ? planFields.filter(([key]) => plan[key]?.trim()) : [];
  return `<section class="panel"><h2>${experience ? 'Rancang pengalaman dengan SAMMBoB' : 'Rancang jawapan'}</h2>
    <p>${experience ? 'Catat butiran ringkas tentang pengalaman kamu. Jika kamu belum pernah melaluinya, gunakan satu pengalaman atau pemerhatian yang hampir sama.' : 'Tulis isi ringkas dengan I–P–C–K, kemudian cuba sampaikan jawapan secara lisan.'}</p>
    <div class="plan-grid">${fields.map(([key,name,prompt,placeholder]) => `<div class="plan-field">
      <label for="plan-${key}">${name}</label><p id="help-${key}">${escape(prompt)}</p>
      <textarea id="plan-${key}" data-plan="${key}" aria-describedby="help-${key}" maxlength="500"${placeholder ? ` placeholder="${placeholder}"` : ''}>${escape(plan[key] || '')}</textarea></div>`).join('')}</div>
    ${previousPlan.length ? `<details class="previous-plan"><summary>Catatan IPCK terdahulu</summary><dl>${previousPlan.map(([key, name]) => `<div><dt>${name}</dt><dd class="legacy-note">${escape(plan[key])}</dd></div>`).join('')}</dl></details>` : ''}
    ${legacy ? `<details><summary>Catatan terdahulu</summary><p class="legacy-note">${escape(legacy)}</p></details>` : ''}
    <p class="plan-notice" id="notice" role="status">Catatan disimpan dalam pelayar ini.</p>
  </section>`;
}
function practice(row) {
  const conversation = Boolean(row.year);
  const total = row.questions?.length || 1;
  const index = Math.max(0,Math.min(total-1,progress[row.id]?.index || 0));
  const plan = progress[row.id]?.plans?.[index] || {};
  update(row.id,{index});
  main.innerHTML='<div class="detail"><a href="#'+(conversation?'perbualan':'bacaan')+'">Kembali ke '+(conversation?'Senarai Soalan':'Bacaan Lantang')+'</a>' +
    (conversation || !row.category ? '<h1>'+escape(row.theme)+'</h1>' : '') +
    (conversation
      ? '<section class="panel context-panel">'+thumbnail(row, true)+'<div><h2>Ringkasan konteks</h2><p>'+escape(row.context)+'</p></div></section>'+
        '<section class="panel"><h2>Soalan '+(index+1)+' daripada '+total+'</h2><p class="question">'+escape(row.questions[index])+'</p><div class="actions"><button id="prev" '+(index===0?'disabled':'')+'>Soalan sebelumnya</button><button id="next" '+(index===total-1?'disabled':'')+'>Soalan seterusnya</button></div></section>'
      : readingPanel(row)) +
    (conversation ? planPanel(plan, row.ipck[index], progress[row.id]?.notes?.[index], row.experienceQuestions?.includes(index)) : '') +
    '<section class="panel"><h2>Semak latihan</h2>' +
    (conversation
      ? reviewFields.map(([key,label]) => `<label class="check"><input type="checkbox" data-review="${key}" ${plan.review?.[key] ? 'checked' : ''}> ${label}</label>`).join('')
      : '<p>Baca petikan dengan lantang. Semak kejelasan sebutan, jeda dan intonasi kamu.</p><p id="notice" role="status"></p>') +
    '<label class="check finish-check"><input id="done" type="checkbox" '+checked(row.id)+'> '+ (conversation ? 'Tandakan set ini selesai' : 'Tandakan latihan ini selesai')+'</label></section></div>';
  if (conversation) {
    function switchQuestion(next) {
      update(row.id,{index:next});
      render();
      document.querySelector('.question').setAttribute('tabindex','-1');
      document.querySelector('.question').focus();
    }
    const questionNav = document.createElement('nav');
    questionNav.className = 'question-picker';
    questionNav.setAttribute('aria-label','Pilih soalan');
    row.questions.forEach((_, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = i+1;
      button.setAttribute('aria-label', 'Soalan ' + (i+1));
      if (i === index) button.setAttribute('aria-current', 'step');
      else button.onclick = () => switchQuestion(i);
      questionNav.append(button);
    });
    document.querySelector('.question').before(questionNav);
    document.querySelector('#prev').onclick=()=>switchQuestion(index-1);
    document.querySelector('#next').onclick=()=>switchQuestion(index+1);
    const savePlan = changes => {
      Object.assign(plan, changes);
      update(row.id, {plans:{...progress[row.id].plans, [index]:plan}});
    };
    for (const field of document.querySelectorAll('[data-plan]')) {
      field.oninput = () => savePlan({[field.dataset.plan]:field.value});
    }
    for (const field of document.querySelectorAll('[data-review]')) {
      field.onchange = () => savePlan({review:{...plan.review,[field.dataset.review]:field.checked}});
    }
  }
  if (!conversation) setupHighlighter(row);
  document.querySelector('#done').onchange=event=>update(row.id,{done:event.target.checked});
}
function dashboard() {
  const rows=[...bank,...readings].filter(row=>progress[row.id]).sort((a,b)=>progress[b.id].visited-progress[a.id].visited);
  main.innerHTML='<h1>Kemajuan saya</h1><p>'+rows.filter(row=>progress[row.id].done).length+' latihan selesai. Kemajuan ini disimpan dalam pelayar ini.</p>'+
    (rows.length ? '<div class="bank">'+cards(rows)+'</div>' : '<p>Mulakan satu latihan untuk melihat kemajuan kamu.</p>');
}
function render() {
  const route=location.hash.slice(1);
  const area = route.startsWith('latihan/') ? (route.startsWith('latihan/g3-') ? 'perbualan' : 'bacaan') : (route.split('/')[0] || 'utama');
  for (const link of document.querySelectorAll('header nav a')) {
    if (link.hash === '#' + area) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  if (route==='perbualan' || route==='bacaan') list(route==='perbualan');
  else if (route==='kemajuan') dashboard();
  else if (area === "kriteria-lisan") renderOralCriteria(main, route);
  else if (route.split("/")[0] === "nota-perbualan") main.innerHTML = notaPerbualan(route);
  else if (route.startsWith('latihan/')) {
    const row=[...bank,...readings].find(item=>item.id===route.slice(8));
    if (row) practice(row);
    else main.innerHTML='<h1>Latihan tidak ditemui</h1><a href="#utama">Kembali ke laman utama</a>';
  } else home();
}
try {
  [bank,readings]=await Promise.all(['./data/g3.json?v=4','./data/bacaan.json'].map(async path=>{
    const response=await fetch(path);
    if (!response.ok) throw new Error('Data unavailable');
    return response.json();
  }));
  render();
  addEventListener('hashchange',event=>{
    if (location.hash==='#main') return;
    const returning = ['#perbualan','#bacaan'].includes(location.hash) && event.oldURL.includes('#latihan/');
    const previousId = event.oldURL.split('#latihan/')[1];
    render();
    const card = returning && document.getElementById('card-' + previousId);
    const archive = card && card.closest('details');
    if (archive) archive.open = true;
    if (card) card.focus();
    else {
      main.focus();
      window.scrollTo(0,0);
    }
  });
} catch {
  main.innerHTML='<h1>Latihan gagal dimuatkan</h1><p>Muat semula halaman untuk mencuba lagi.</p>';
}
