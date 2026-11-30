const types = [
  ['Perasaan','Nyatakan emosi dan sebabnya.','Apakah perasaan kamu apabila menduduki suatu ujian?','Namakan perasaan kamu, jelaskan puncanya dan beri contoh situasi yang membuat kamu berasa demikian.'],
  ['Pengalaman','Ceritakan perkara yang pernah kamu lalui.','Pernahkah kamu menyertai pertandingan sukan? Ceritakan.','Ceritakan satu pengalaman khusus. Jelaskan apa yang berlaku, perasaan kamu dan perkara yang kamu pelajari.'],
  ['Pendapat','Berikan pandangan atau cadangan.','Pada pendapat kamu, apakah yang boleh dilakukan oleh pihak sekolah untuk menghentikan pembulian siber?','Nyatakan pandangan kamu dengan jelas, beri sebab yang munasabah dan sokong pandangan kamu dengan contoh.'],
  ['Pendirian','Nyatakan sama ada kamu bersetuju atau tidak.','Alat digital mampu mengukuhkan hubungan antara manusia. Berikan komen kamu.','Nyatakan pendirian kamu terlebih dahulu, kemudian berikan alasan yang kukuh dan contoh yang relevan.'],
];
const steps = [
  ['I','Isi','Nyatakan jawapan utama kamu.','Saya berasa gementar sebelum menduduki ujian.'],
  ['P','Penjelasan','Jelaskan sebab, cara atau kesannya.','Saya berkata begitu kerana saya bimbang akan terlupa perkara yang sudah saya ulang kaji.'],
  ['C','Contoh','Berikan satu contoh yang nyata dan relevan.','Sebagai contoh, sebelum ujian Matematik, saya risau akan tersilap memilih rumus walaupun sudah membuat latihan.'],
  ['K','Kaitan kepada soalan','Hubungkan huraian dengan soalan asal.','Oleh itu, rasa bimbang tentang ketepatan jawapan membuat saya gementar sebelum ujian.'],
];
const connectors = [
  ['Mulakan pandangan','Pada pendapat saya, …'],
  ['Berikan sebab','Saya berkata begitu kerana …','Hal ini demikian kerana …'],
  ['Berikan contoh','Sebagai contoh, …'],
  ['Tambah idea','Selain itu, …','Tambahan pula, …'],
  ['Tunjukkan perbezaan','Namun begitu, …','Walau bagaimanapun, …'],
  ['Nyatakan kesan atau simpulkan','Ini menunjukkan bahawa …','Oleh itu, …','Secara kesimpulannya, …'],
];

const questionPages = ['perasaan','pengalaman','pendapat','pendirian'];
const questionImages = ['perasaan','pengalaman-v2','pendapat','pendirian-v2'];
const root = 'nota-perbualan';
const sections = [
  ['jenis-soalan','Jenis Soalan','Kenali Perasaan, Pengalaman, Pendapat dan Pendirian.'],
  ['penanda-wacana','Penanda Wacana','Hubungkan idea, sebab dan contoh dalam respons.'],
];
const feelings = [
  ['Gembira','😄','Berasa senang hati apabila sesuatu yang baik berlaku.','Saya berasa gembira apabila rakan saya berjaya dalam pertandingan itu.'],
  ['Sedih','😢','Berasa pilu akibat kehilangan atau kejadian yang menyayat hati.','Saya berasa sedih apabila sahabat saya berpindah sekolah.'],
  ['Kecewa','😞','Berasa hampa apabila hasilnya tidak seperti yang diharapkan.','Saya kecewa kerana pasukan kami tewas walaupun sudah berlatih bersungguh-sungguh.'],
  ['Marah','😠','Berasa geram apabila dilayan dengan buruk atau melihat ketidakadilan.','Saya marah apabila melihat seorang murid mengejek rakan sekelasnya.'],
  ['Risau','😟','Berasa tidak tenang memikirkan sesuatu yang mungkin berlaku.','Saya risau kerana adik belum pulang walaupun hari sudah lewat.'],
  ['Bimbang','😰','Berasa khuatir tentang masalah atau akibat yang mungkin timbul.','Saya bimbang akan terlupa rumus ketika menjawab soalan Matematik.'],
  ['Terkejut','😲','Berasa tersentak apabila berlaku sesuatu di luar jangkaan.','Saya terkejut apabila nama saya diumumkan sebagai pemenang.'],
];

function modelResponse() {
  return `<dl class="nota-model">${steps.map(([letter,name,,example]) =>
    `<div><dt><span class="nota-letter">${letter}</span> ${name}</dt><dd>${example}</dd></div>`).join('')}</dl>`;
}

const experiencePrompts = [
  ['Siapa','Siapakah yang terlibat?'],
  ['Apa','Apakah yang berlaku?'],
  ['Mengapa','Mengapakah kamu menyertai kegiatan itu?'],
  ['(di) Mana','Di manakah peristiwa itu berlaku?'],
  ['Bila','Bilakah peristiwa itu berlaku?'],
  ['Bagaimana','Bagaimanakah peristiwa itu berlaku atau berakhir?'],
];

function experienceMap() {
  return `<p>Gunakan SAMMBoB untuk memilih butiran penting semasa menceritakan pengalaman kamu.</p>
    <div class="nota-mindmap" role="group" aria-label="Enam panduan SAMMBoB">
      <strong class="nota-map-center">SAMMBoB</strong>
      <dl>${experiencePrompts.map(([word,prompt]) => `<div><dt>${word}</dt><dd>${prompt}</dd></div>`).join('')}</dl>
    </div>
    <p class="nota-experience-feeling"><strong>Perasaan</strong> Apakah perasaan kamu sebelum, semasa atau selepas peristiwa itu? Pilih perasaan yang berkaitan dengan soalan dan jelaskan sebabnya.</p>`;
}

const opinionActors = [
  ['Individu','👤','Amalkan tindakan yang boleh kamu lakukan sendiri.'],
  ['Sekolah','🏫','Cadangkan langkah yang boleh diambil oleh guru atau pihak sekolah.'],
  ['Masyarakat','👥','Fikirkan cara jiran, sukarelawan atau pertubuhan setempat boleh bekerjasama.'],
  ['Negara','<svg class="nota-airport" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14l-2 6H7L5 5zm5 6-1 9m5-9 1 9M5 20h14M12 2v3M9 5l1 6m5-6-1 6"/></svg>','Cadangkan dasar, program atau kemudahan yang boleh disediakan oleh pihak pemerintah.'],
];

const opinionExamples = [
  ['buli','Saranan · Sekolah','Apakah yang boleh dilakukan oleh pihak sekolah untuk menangani masalah pembulian?',[
    'Pihak sekolah boleh menyediakan saluran aduan sulit untuk murid.',
    'Murid yang takut diejek atau diugut lebih berani meminta bantuan apabila identiti mereka dirahsiakan.',
    'Sebagai contoh, murid boleh mengisi borang sulit yang hanya boleh dibaca oleh guru kaunseling.',
    'Dengan cara ini, pihak sekolah dapat mengetahui kejadian buli lebih awal dan mengambil tindakan.',
  ]],
  ['kejiranan-pic','Saranan · Negara','Apakah yang pihak pemerintah boleh lakukan untuk menggalakkan semangat kejiranan?',[
    'Pihak pemerintah boleh menyediakan dana untuk kegiatan yang dirancang oleh penduduk setempat.',
    'Dana itu membantu penduduk membeli bahan dan mengadakan kegiatan yang memberi mereka peluang untuk bekerjasama.',
    'Sebagai contoh, penduduk boleh menggunakan dana itu untuk membina kebun komuniti dan bergilir-gilir menjaga tanaman.',
    'Apabila jiran kerap bertemu dan saling membantu, hubungan mereka menjadi lebih erat dan semangat kejiranan bertambah kukuh.',
  ]],
  ['air','Kepentingan','Mengapakah penting untuk kita menjimatkan air?',[
    'Menjimatkan air penting supaya bekalan air bersih dapat digunakan dengan lebih berhemah.',
    'Apabila kita menggunakan air sekadar yang diperlukan, kurang air bersih terbuang dalam kegiatan harian.',
    'Sebagai contoh, kita boleh menutup paip semasa memberus gigi dan membukanya semula apabila hendak berkumur.',
    'Amalan ini mengurangkan pembaziran air dan membantu menjaga bekalan untuk kegunaan bersama.',
  ]],
];

const opinionSteps = [
  ['Isi','Jawab terus dengan satu manfaat atau saranan.'],
  ['Penjelasan','Terangkan sebab atau bagaimana isi itu membantu.'],
  ['Contoh','Berikan satu situasi atau tindakan yang khusus.'],
  ['Kaitan','Hubungkan kesannya dengan perkara yang ditanya.'],
];

function opinionGuide() {
  return `<div class="nota-opinion-focus">
    <div class="nota-card"><h3>Manfaat atau kepentingan</h3><p>Terangkan faedah sesuatu amalan atau mengapa perkara itu penting. Nyatakan siapa yang mendapat manfaat dan bagaimana.</p></div>
    <div class="nota-card"><h3>Saranan</h3><p>Kenal pasti pihak yang disebut. Cadangkan satu tindakan yang boleh dilakukan oleh pihak itu dan jelaskan bagaimana tindakan tersebut membantu.</p></div>
  </div>
  <h3>Pihak yang boleh bertindak</h3><dl class="nota-opinion-actors">
    ${opinionActors.map(([actor,icon,tip]) => `<div class="nota-card"><dt><span class="nota-emoji" aria-hidden="true">${icon}</span>${actor}</dt><dd>${tip}</dd></div>`).join('')}
  </dl>
  <h3>Kembangkan jawapan dengan I–P–C–K</h3>
  <dl class="nota-opinion-steps">${opinionSteps.map(([label,tip]) => `<div><dt>${label}</dt><dd>${tip}</dd></div>`).join('')}</dl>`;
}

function opinionQuestions() {
  return `<div class="nota-opinion-examples">${opinionExamples.map(([image,focus,question,answer]) => `<article class="nota-card">
    <img src="./assets/nota/pendapat-${image}.webp" width="420" height="280" alt="" loading="lazy">
    <div class="nota-body"><p class="nota-opinion-label">${focus}</p><h3>${question}</h3>
      <details><summary>Lihat contoh respons I–P–C–K</summary><dl class="nota-opinion-response">${opinionSteps.map(([label],index) => `<div><dt>${label}</dt><dd>${answer[index]}</dd></div>`).join('')}</dl></details>
    </div>
  </article>`).join('')}</div>`;
}

const stanceSteps = [
  ['Isi','Nyatakan pendirian kamu dengan jelas.'],
  ['Penjelasan','Terangkan sebab kamu memilih pendirian itu.'],
  ['Contoh','Berikan contoh khusus yang menyokong sebab kamu.'],
  ['Kaitan','Kaitkan contoh dengan pernyataan dan tegaskan semula pendirian kamu.'],
];

const stanceExamples = [
  ['setuju','Secara umum, saya bersetuju',[
    'Secara umum, saya bersetuju bahawa alat digital mampu mengukuhkan hubungan kerana alat ini memudahkan kita berhubung walaupun berjauhan.',
    'Melalui panggilan video, kita dapat melihat wajah dan mendengar suara orang yang kita sayangi. Kita juga dapat berkongsi cerita dengan lebih kerap.',
    'Sebagai contoh, sepupu saya yang belajar di luar negara membuat panggilan video setiap minggu dengan nenek. Mereka bertanya khabar dan bercerita tentang kegiatan harian masing-masing.',
    'Oleh itu, walaupun mereka tinggal berjauhan, alat digital membantu mereka kekal rapat.',
  ],'Saya faham bahawa telefon boleh mengganggu perbualan apabila kita sedang bersama. Namun begitu, saya tetap berpendirian bahawa alat digital dapat mengukuhkan hubungan dengan orang yang tinggal jauh.'],
  ['tidak-setuju','Secara umum, saya tidak bersetuju',[
    'Secara umum, saya tidak bersetuju bahawa alat digital mengukuhkan hubungan kerana penggunaan yang berlebihan boleh mengurangkan perhatian kita terhadap orang di sekeliling.',
    'Apabila kita asyik melihat skrin, kita mungkin kurang mendengar atau memberi respons. Lama-kelamaan, orang lain mungkin berasa kurang dihargai.',
    'Sebagai contoh, semasa makan bersama keluarga, ada ahli keluarga yang terus menatal media sosial walaupun adik sedang bercerita tentang harinya di sekolah.',
    'Oleh itu, apabila penggunaan alat digital mengganggu perbualan bersemuka, hubungan antara ahli keluarga boleh menjadi renggang.',
  ],'Saya akui bahawa panggilan video memudahkan kita menghubungi orang yang tinggal jauh. Namun begitu, saya tetap berpendirian bahawa penggunaan alat digital secara berlebihan boleh merenggangkan hubungan apabila kita kurang memberikan perhatian kepada orang di sisi.'],
];

function stanceGuide() {
  return `<p>Apabila diminta memberikan komen tentang sesuatu pernyataan, pilih pendirian yang paling meyakinkan bagi kamu. Nyatakan sama ada kamu setuju atau tidak setuju, kemudian sokong pilihan kamu dengan sebab dan contoh.</p>
    <figure class="nota-stance-figure"><img src="./assets/nota/pendirian-panduan.webp" width="1672" height="941" alt="Ilustrasi dua pilihan pendirian, setuju dan tidak setuju. Kedua-duanya disokong dengan sebab dan contoh."></figure>
    <h3>Kembangkan respons dengan I–P–C–K</h3>
    <dl class="nota-opinion-steps">${stanceSteps.map(([label,tip],i) => `<div><dt><span class="nota-letter">${steps[i][0]}</span> ${label}</dt><dd>${tip}</dd></div>`).join('')}</dl>`;
}

function stanceQuestions(question) {
  return `<p class="nota-question">${question}</p>
    <div class="nota-stance-examples">${stanceExamples.map(([id,title,answer,perspective]) => `<article class="nota-card nota-stance-card ${id}">
      <h3>${title}</h3>
      <dl class="nota-opinion-response">${stanceSteps.map(([label],i) => `<div><dt>${steps[i][0]} · ${label}</dt><dd>${answer[i]}</dd></div>`).join('')}</dl>
      <details><summary>Lihat contoh sudut pandangan lain</summary><p>${perspective}</p></details>
    </article>`).join('')}</div>
    <aside class="nota-card nota-stance-tip" aria-labelledby="nota-stance-tip-title">
      <h3 id="nota-stance-tip-title">Pertimbangkan sudut pandangan lain</h3>
      <ol>
        <li><strong>Sebut satu pandangan yang berbeza.</strong> Jika kamu setuju, sebut satu sebab orang lain mungkin tidak setuju. Jika kamu tidak setuju, sebut satu sebab orang lain mungkin setuju. Ini menunjukkan kepada pemeriksa bahawa kamu memahami pandangan pihak lain.</li>
        <li><strong>Kembali kepada pendirian kamu.</strong> Nyatakan semula pendirian asal kamu dengan ayat ini.
          <p class="nota-stance-starter">“Namun begitu, saya tetap berpendirian bahawa …”</p>
        </li>
      </ol>
    </aside>`;
}

function questionPage(index) {
  const [name,cue,question,guidance] = types[index];
  const isFeeling = index === 0;
  const isExperience = index === 1;
  const isOpinion = index === 2;
  const isStance = index === 3;
  return `<p><a href="#${root}/jenis-soalan">Kembali ke Jenis Soalan</a></p>
    <section class="nota-intro"><div><h1>${name}</h1><p>${cue}</p></div>
      <img src="./assets/nota/${questionImages[index]}.webp" width="560" height="330" alt=""></section>
    <section class="nota-method"><h2>Apa yang perlu dilakukan?</h2>
      ${isFeeling ? `<ol class="nota-instructions">
        <li><strong>Nyatakan perasaan.</strong> Pilih perkataan yang tepat dan jawab terus dengan “Saya berasa …”.</li>
        <li><strong>Jelaskan sebabnya.</strong> Sebut perkara dalam situasi yang membuat kamu berasa begitu.</li>
        <li><strong>Berikan contoh.</strong> Tambahkan satu butiran daripada pengalaman sendiri atau situasi yang munasabah.</li>
        <li><strong>Kaitkan semula.</strong> Hubungkan contoh dengan perasaan yang ditanya.</li>
      </ol>` : isExperience ? experienceMap() : isOpinion ? opinionGuide() : isStance ? stanceGuide() : `<p>${guidance}</p>`}
    </section>
    <section><h2>Soalan Contoh</h2>${isOpinion ? opinionQuestions() : isStance ? stanceQuestions(question) : `<p class="nota-question">${question}</p>`}
      ${isFeeling ? '<h3>Contoh respons I–P–C–K</h3>' + modelResponse() : ''}
      ${isExperience ? `<h3>Contoh respons</h3><p>Ya, saya pernah menyertai pertandingan badminton. Pada bulan lalu, saya dan rakan sekelas saya mewakili kelas kami di dewan sekolah kerana kami ingin mencuba acara beregu. Pada mulanya, kami kerap berebut untuk menyambut bulu tangkis yang sama. Selepas berbincang, kami membahagikan kawasan gelanggang dan mula bermain dengan lebih teratur. Saya berasa bangga kerana kami dapat bekerjasama walaupun kami tidak memenangi perlawanan itu.</p>` : ''}
    </section>
    ${isFeeling ? `<section><h2>Glosari Perasaan</h2><dl class="nota-glossary">
      ${feelings.map(([word,emoji,meaning,example]) => `<div class="nota-card"><dt><span class="nota-emoji" aria-hidden="true">${emoji}</span> ${word}</dt><dd><p>${meaning}</p><p class="nota-feeling-example">${example}</p></dd></div>`).join('')}
    </dl><p class="nota-cue">Risau dan bimbang hampir sama maknanya. Pilih satu dan jelaskan sebabnya dengan khusus.</p></section>` : ''}`;
}

export function notaPerbualan(route) {
  const slug = route.split('/')[1] || '';
  const page = slug === 'struktur-respons' ? 'perasaan' : slug;
  const questionIndex = questionPages.indexOf(page);
  const active = questionIndex >= 0 ? 'jenis-soalan' : page;
  const nav = `<nav class="nota-links" aria-label="Bahagian Nota Perbualan">
    <a href="#${root}">Nota Perbualan</a>${sections.map(([id,name]) =>
      `<a href="#${root}/${id}" ${active === id ? 'aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;
  let content;
  if (questionIndex >= 0) content = questionPage(questionIndex);
  else if (page === 'jenis-soalan') {
    content = `<h1>Jenis Soalan</h1><div class="nota-types">
      ${types.map(([name,cue],index) => `<a class="nota-card nota-lesson-link" href="#${root}/${questionPages[index]}">
        <img src="./assets/nota/${questionImages[index]}.webp" width="560" height="330" alt="">
        <div class="nota-type-copy"><strong>${name}</strong><span class="nota-cue">${cue}</span></div></a>`).join('')}
    </div>`;
  } else if (page === 'penanda-wacana') {
    content = `<h1>Penanda Wacana</h1><div class="nota-connectors">
      ${connectors.map(([purpose,...phrases]) => `<section class="nota-card nota-phrase"><h2>${purpose}</h2>
        <ul>${phrases.map(phrase => `<li>${phrase}</li>`).join('')}</ul></section>`).join('')}
    </div>`;
  } else {
    content = `<section class="nota-intro"><div><h1>Nota Perbualan</h1><p>Kenal pasti kehendak soalan, susun jawapan dan pilih penanda wacana yang sesuai.</p></div>
      <img src="./assets/perbualan.webp" width="720" height="500" alt=""></section>
      <div class="nota-hub">${sections.map(([id,name,cue]) => `<a class="nota-card nota-hub-link" href="#${root}/${id}"><img class="nota-hub-image" src="./assets/nota/${id}.svg?v=2" width="640" height="250" alt=""><div class="nota-hub-copy"><div><strong>${name}</strong><span class="nota-cue">${cue}</span></div></div></a>`).join('')}</div>`;
  }
  return `<article class="nota-page">${page ? nav : ''}${content}</article>`;
}
