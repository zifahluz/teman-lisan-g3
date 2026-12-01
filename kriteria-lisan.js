const reading = {
  name: 'Sebutan dan Pengucapan serta Kelancaran dan Rentak',
  max: 10,
  bands: [
    ['Sebutan hampir sempurna', 'Pengucapan amat jelas', 'Lancar dan kelajuannya sesuai', 'Tekanan dan rentak sesuai', 'Intonasi pelbagai dan sesuai'],
    ['Sekali-sekala, terdapat kesilapan dalam sebutan', 'Kebanyakan masanya, pengucapan jelas', 'Pada umumnya, lancar', 'Kesilapan kecil dalam tekanan dan rentak', 'Kebanyakan masanya, intonasi pelbagai dan sesuai'],
    ['Beberapa kesilapan yang ketara dalam sebutan', 'Pada umumnya, pengucapan jelas', 'Agak tersekat-sekat', 'Beberapa kesilapan dalam tekanan dan rentak', 'Intonasi agak pelbagai dan sesuai'],
    ['Kebanyakan masanya, sebutan tidak tepat', 'Pengucapan tidak jelas', 'Sering tersekat-sekat', 'Banyak kesilapan dalam tekanan dan rentak', 'Tiada atau sedikit sahaja kepelbagaian dan penggunaan intonasi yang sesuai'],
  ],
  criteria: ['Sebutan', 'Pengucapan', 'Kelancaran dan Kelajuan', 'Tekanan dan Rentak', 'Intonasi'],
  ranges: ['9–10', '6–8', '3–5', '1–2'],
};

const conversation = [
  {
    name: 'Respons Peribadi dan Pengembangan Idea',
    max: 20,
    criteria: ['Respons Peribadi', 'Pengembangan Idea', 'Contoh atau Ilustrasi', 'Mengekalkan Perbualan'],
    bands: [
      ['Memberikan respons peribadi yang difikirkan dengan teliti terhadap topik perbualan', 'Mengembangkan idea dengan jelas dan koheren', 'Berupaya mengembangkan idea dengan menggunakan contoh/ilustrasi', 'Sentiasa berupaya mengekalkan perbualan'],
      ['Memberikan respons peribadi yang menunjukkan pemahaman terhadap topik perbualan', 'Mengembangkan kebanyakan idea dengan jelas dan koheren', 'Berupaya mengembangkan kebanyakan idea dengan menggunakan contoh/ilustrasi', 'Kebanyakan masanya, berupaya mengekalkan perbualan'],
      ['Memberikan respons peribadi yang mudah sahaja terhadap topik perbualan', 'Mengembangkan beberapa idea dengan agak jelas dan koheren', 'Berupaya mengembangkan beberapa idea dengan menggunakan contoh/ilustrasi', 'Kadangkala berupaya mengekalkan perbualan'],
      ['Hampir tidak dapat memberikan sebarang respons peribadi terhadap topik perbualan', 'Hampir tidak berupaya mengembangkan idea dengan jelas dan koheren', 'Tidak berupaya mengembangkan kebanyakan idea dengan menggunakan contoh/ilustrasi', 'Hampir tidak berupaya mengekalkan perbualan'],
    ],
  },
  {
    name: 'Bahasa dan Kelancaran',
    max: 20,
    criteria: ['Kosa Kata dan Bentuk Ayat', 'Sebutan dan Intonasi', 'Kelancaran dan Kelajuan'],
    bands: [
      ['Menggunakan kosa kata dan bentuk ayat yang sesuai dan pelbagai dengan baik', 'Menggunakan sebutan yang sangat baik dan intonasi yang sesuai dalam perbualan', 'Lancar dan kelajuan sesuai'],
      ['Menggunakan kosa kata yang pelbagai dan sesuai dengan memadai serta bentuk ayat yang mudah', 'Menggunakan sebutan yang baik dan intonasi yang sesuai dalam perbualan', 'Pada umumnya, lancar'],
      ['Menggunakan kosa kata dan bentuk ayat yang asas dan kadangkala tidak sesuai', 'Membuat beberapa kesilapan dalam sebutan dan intonasi dalam perbualan', 'Beberapa kali tersekat-sekat dan terhenti pada waktu yang tidak sesuai'],
      ['Menggunakan kosa kata dan bentuk ayat yang asas dan kadangkala tidak sesuai', 'Membuat banyak kesilapan dalam sebutan dan intonasi dalam perbualan', 'Kerap tersekat-sekat dan terhenti pada waktu yang tidak sesuai'],
    ],
  },
];
const conversationRanges = ['16–20', '11–15', '6–10', '1–5'];

export function renderOralCriteria(main, route) {
  const isConversation = route === 'kriteria-lisan/perbualan';
  const components = isConversation ? conversation : [reading];
  const ranges = isConversation ? conversationRanges : reading.ranges;
  let componentIndex = 0;
  let band = 0;
  let comparisonCriterion = 0;

  main.innerHTML = `<div class="oral-criteria">
    <section class="hero criteria-hero"><div><h1>Kriteria Lisan</h1><p>Kenali Jalur Pemarkahan</p></div></section>
    <nav class="criteria-sections" aria-label="Bahagian Kriteria Lisan">
      <a href="#kriteria-lisan"${isConversation ? '' : ' aria-current="page"'}>Bacaan <small>10 markah</small></a>
      <a href="#kriteria-lisan/perbualan"${isConversation ? ' aria-current="page"' : ''}>Perbualan <small>40 markah</small></a>
    </nav>
    <h2>${isConversation ? 'Perbualan' : 'Bacaan Lantang'}</h2>
    ${isConversation ? `<div class="criteria-components" role="group" aria-label="Komponen Perbualan">${components.map((c, i) => `<button type="button" data-criteria-component="${i}">${c.name}<small>${c.max} markah</small></button>`).join('')}</div>` : ''}
    <h3 id="criteria-pick">Pilih jalur untuk diterokai</h3>
    <div class="criteria-bands" role="group" aria-labelledby="criteria-pick">${ranges.map((range, i) => `<button type="button" class="criteria-tone-${i}" data-criteria-band="${i}"><strong>Jalur ${i + 1}</strong><small>${range} markah</small></button>`).join('')}</div>
    <article class="panel criteria-detail" aria-live="polite" aria-atomic="true"></article>
    <h3>Apakah perbezaannya?</h3>
    <label class="criteria-compare-label" for="criteria-compare-aspect">Aspek untuk dibandingkan</label>
    <select id="criteria-compare-aspect"></select>
    <div class="criteria-compare" role="group" aria-label="Bandingkan jalur"></div>
  </div>`;

  const detail = main.querySelector('.criteria-detail');
  const compare = main.querySelector('.criteria-compare');
  const aspect = main.querySelector('#criteria-compare-aspect');
  function update() {
    const component = components[componentIndex];
    main.querySelectorAll('[data-criteria-component]').forEach((button) => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.criteriaComponent) === componentIndex));
    });
    main.querySelectorAll('.criteria-bands button').forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === band));
    });
    detail.className = `panel criteria-detail criteria-tone-${band}`;
    detail.innerHTML = `<div class="criteria-detail-head"><div><p>${component.name}</p><h3>Jalur ${band + 1}</h3></div><p class="criteria-score"><strong>${ranges[band]}</strong><small>daripada ${component.max} markah</small></p></div>
      <dl>${component.criteria.map((label, index) => `<div><dt>${label}</dt><dd>${component.bands[band][index]}</dd></div>`).join('')}</dl>`;
    aspect.innerHTML = component.criteria.map((label, index) => `<option value="${index}">${label}</option>`).join('');
    aspect.value = comparisonCriterion;
    compare.innerHTML = component.bands.map((descriptors, index) => `<button type="button" class="criteria-tone-${index}" data-criteria-band="${index}" aria-pressed="${index === band}"><span><strong>Jalur ${index + 1}</strong><small>${ranges[index]} markah</small></span><span>${descriptors[comparisonCriterion]}</span></button>`).join('');
  }
  aspect.addEventListener('change', () => {
    comparisonCriterion = Number(aspect.value);
    update();
  });
  const panel = main.querySelector('.oral-criteria');
  panel.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-criteria-component')) {
      componentIndex = Number(button.dataset.criteriaComponent);
      comparisonCriterion = 0;
    } else band = Number(button.dataset.criteriaBand);
    const inComparison = compare.contains(button);
    update();
    if (inComparison) compare.querySelector(`[data-criteria-band="${band}"]`).focus();
  });
  update();
}
