/* =========================================================
   Corpo & Mente · interações
   ========================================================= */
(() => {
  'use strict';

  const WA_NUMBER = '5561981016700';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => innerWidth <= 640;
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

  /* ---------- Convênios (F=Fisioterapia, R=RPG, P=Pilates, A=Acupuntura) ---------- */
  const PLANS = [
    ['AFEB (Brasal)', 'FR'], ['AFFEGO', 'FR'], ['Allianz Saúde', 'FR'], ['ASETE (ASTE)', 'F'],
    ['BACEN', 'FRA'], ['Bombeiros', 'FRPA'], ['CAEME-GO', 'F'], ['CAESAN', 'FR'], ['CAMED Saúde', 'A'],
    ['Care Plus', 'FR'], ['CASEC (Codevasf)', 'FR'], ['Casembrapa', 'FR'], ['CASSI', 'FR'],
    ['Claro S/A', 'FRA'], ['CNTI', 'F'], ['CONAB', 'FR'], ['Correios (Postal Saúde)', 'FR'],
    ['Embaixada da Austrália', 'FRA'], ['Embaixada Real da Dinamarca', 'FRA'], ["Embaixada da Côte d'Ivoire", 'FRA'],
    ['Embaixada da Nigéria', 'FRA'], ['Embaixada do Quênia', 'FRA'], ['E-Vida (Eletronorte)', 'FRA'],
    ['Embratel', 'FR'], ['FACEB', 'A'], ['FAPES (BNDES)', 'FRA'], ['FASCAL', 'FRA'], ['FUSEX', 'FRA'],
    ['Gama Saúde', 'FRA'], ['GDF Saúde', 'F'], ['Gravia', 'F'], ['Infraero', 'FR'], ['Life Empresarial', 'FR'],
    ['Notre Dame', 'F'], ['Omint', 'FRA'], ['PAME', 'FR'], ['Petrobras Distribuidora', 'FR'], ['Petrobras Petróleo', 'FR'],
    ['Plan Assiste (MPDFT · MPF · MPM · MPT)', 'FRPA'], ['Pró-Ser (STJ)', 'FRP'], ['PM DF', 'FRP', 'em negociação'],
    ['PROASA', 'F'], ['Real Grandeza (Furnas)', 'FR'], ['SAMP/AGMP', 'FRA'], ['Saúde Caixa', 'FRPA'],
    ['Serpro', 'FR'], ['STF-Med', 'FRPA'], ['STM (PLAS/JMU)', 'FRA'], ['Telos', 'FRA'], ['TJDFT (Pró-Saúde)', 'FRPA'],
    ['TRE Saúde', 'FPA'], ['TRF (Pró-Social)', 'FRPA'], ['TRT Saúde', 'FR'], ['TST Saúde', 'FRPA'], ['Unafisco (Sindifisco)', 'FRA']
  ].map(([n, c, note]) => ({ n, c, note, k: norm(n) }));
  const MOD_KEY = { Fisioterapia: 'F', RPG: 'R', Pilates: 'P', Acupuntura: 'A' };

  // contagens reais
  const count = l => PLANS.filter(p => p.c.includes(l)).length;
  const counts = { f: count('F'), r: count('R'), p: count('P'), a: count('A') };
  $$('[data-stat]').forEach(el => el.textContent = counts[el.dataset.stat]);
  $$('[data-count]').forEach(el => el.textContent = counts[el.dataset.count] + ' convênios');

  /* ---------- Intro ---------- */
  const intro = $('#intro');
  const ready = () => document.body.classList.add('is-ready');
  if (reduce || sessionStorage.getItem('cm-intro')) {
    intro.classList.add('is-gone'); ready();
  } else {
    sessionStorage.setItem('cm-intro', '1');
    setTimeout(() => { intro.classList.add('is-open'); setTimeout(ready, 250); }, 1550);
    setTimeout(() => intro.classList.add('is-gone'), 2800);
  }

  /* ---------- Header ---------- */
  const header = $('#header');
  const hero = $('#inicio');
  let lastY = scrollY;
  const onScrollHeader = () => {
    const y = scrollY;
    const heroH = hero.offsetHeight;
    header.classList.toggle('is-solid', y > heroH - 90);
    if (!header.classList.contains('menu-open')) header.classList.toggle('is-hidden', y > lastY && y > heroH);
    lastY = y;
    $('.wa-float').classList.toggle('show', y > innerHeight * .6);
  };

  const burger = $('#burger'), nav = $('#nav');
  const toggleMenu = open => {
    burger.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('lock', open);
  };
  burger.addEventListener('click', () => toggleMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a, button', nav).forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------- Hero dividido ---------- */
  const layer = $('.hero__layer');
  let target = .5, cur = .5, auto = true, t0 = performance.now(), tapUntil = 0;
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || isMobile()) return;
    const r = hero.getBoundingClientRect();
    target = clamp((e.clientX - r.left) / r.width, .1, .9);
    auto = false;
  });
  hero.addEventListener('pointerleave', () => { auto = true; t0 = performance.now() - 1200; });
  hero.addEventListener('click', e => {
    if (!isMobile() || e.target.closest('button, a')) return;
    const r = layer.getBoundingClientRect();
    if (e.clientY > r.bottom) return;
    target = (e.clientY - r.top) / r.height < cur ? .74 : .38; // revela a metade tocada
    tapUntil = performance.now() + 2600;
  });
  // touch-drag horizontal no desktop/tablet
  hero.addEventListener('touchmove', e => {
    if (isMobile()) return;
    const r = hero.getBoundingClientRect();
    target = clamp((e.touches[0].clientX - r.left) / r.width, .1, .9);
    auto = false;
  }, { passive: true });

  const heroLoop = now => {
    const mob = isMobile();
    if (now < tapUntil) { /* mantém o alvo do toque */ }
    else if (auto || mob) {
      const k = (now - t0) / 1000;
      target = mob ? .55 + Math.sin(k * .9) * .1 : .5 + Math.sin(k * .7) * .14;
    }
    cur += (target - cur) * (reduce ? 1 : .07);
    hero.style.setProperty('--split', (cur * 100).toFixed(2) + '%');
    if (mob) hero.style.setProperty('--splitPx', (cur * layer.offsetHeight).toFixed(1) + 'px');
    if (hero.getBoundingClientRect().bottom > 0) requestAnimationFrame(heroLoop);
    else heroPaused = true;
  };
  let heroPaused = false;
  requestAnimationFrame(heroLoop);
  const wakeHero = () => { if (heroPaused && hero.getBoundingClientRect().bottom > 0) { heroPaused = false; requestAnimationFrame(heroLoop); } };

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal, .card').forEach(el => io.observe(el));

  /* ---------- Equilíbrio ---------- */
  const BAL = [
    { kicker: 'Todo o peso no corpo', title: 'Fisioterapia', mod: 'Fisioterapia', tilt: -12,
      img: 'photo-1706353399656-210cca727a33', alt: 'Fisioterapeuta tratando o ombro de uma paciente na maca',
      desc: 'Quando a dor, uma lesão ou uma cirurgia limitam o movimento, a fisioterapia vem primeiro. A equipe combina exercício terapêutico e recursos como eletro, termo e crioterapia.',
      list: ['Lesões e entorses', 'Pós-operatório', 'Tendinites e bursites', 'Artrite e artrose'] },
    { kicker: 'Pendendo para o corpo', title: 'R.P.G.', mod: 'RPG', tilt: -6,
      img: 'photo-1599447421416-3414500d18a5', alt: 'Paciente em postura de alongamento global',
      desc: 'Se o incômodo vem da postura, a Reeducação Postural Global trata o corpo como uma cadeia só: músculos, articulações e sensações juntos.',
      list: ['Escoliose e lordose', 'Hérnia de disco', 'Dor cervical e dorsal', 'Joelhos e pés'] },
    { kicker: 'Bem no centro', title: 'Pilates', mod: 'Pilates', tilt: 0,
      img: 'photo-1747239069226-55382c570116', alt: 'Aluna fazendo exercício de Pilates no aparelho reformer',
      desc: 'Equilíbrio é a especialidade da casa. O Pilates fortalece, alinha e alonga, e também treina concentração e respiração. Corpo e mente trabalhando juntos.',
      list: ['Fortalecimento', 'Alinhamento postural', 'Flexibilidade', 'Gestantes'] },
    { kicker: 'Pendendo para a mente', title: 'Massoterapia', mod: 'Massoterapia', tilt: 6,
      img: 'photo-1600334129128-685c5582fd35', alt: 'Massagem com pedras quentes nas costas',
      desc: 'Tensão acumulada, cansaço e inchaço pedem pausa. Massagem terapêutica, drenagem linfática e quick massage devolvem leveza ao corpo e à cabeça.',
      list: ['Massagem terapêutica', 'Drenagem linfática', 'Quick massage', 'Cuidados com a pele'] },
    { kicker: 'Todo o peso na mente', title: 'Acupuntura', mod: 'Acupuntura', tilt: 12,
      img: 'photo-1512290923902-8a9f81dc236c', alt: 'Sessão de acupuntura no rosto de uma paciente relaxada',
      desc: 'Ansiedade, insônia e enxaqueca também moram no corpo. A acupuntura atua como complemento ao tratamento, com efeito analgésico e relaxante.',
      list: ['Ansiedade e estresse', 'Insônia', 'Dor de cabeça e enxaqueca', 'Lombalgia e ciática'] }
  ];
  const range = $('#balanceRange'), beam = $('#beam'), res = $('#balanceResult');
  const balImg = $('#balImg');
  const ticks = $$('.balance__ticks button');
  let balTimer;
  const setBalance = (v, instant) => {
    const d = BAL[v];
    beam.style.setProperty('--tilt', d.tilt + 'deg');
    range.setAttribute('aria-valuetext', d.title);
    ticks.forEach((b, i) => b.classList.toggle('on', i === v));
    const apply = () => {
      $('#balKicker').textContent = d.kicker;
      $('#balTitle').textContent = d.title;
      $('#balDesc').textContent = d.desc;
      $('#balList').innerHTML = d.list.map(x => `<li>${x}</li>`).join('');
      const cta = $('#balCta');
      cta.dataset.modalidade = d.mod;
      cta.firstChild.textContent = `Começar ${d.mod === 'Fisioterapia' || d.mod === 'Massoterapia' || d.mod === 'Acupuntura' ? 'pela' : 'pelo'} ${d.title} `;
      balImg.src = `https://images.unsplash.com/${d.img}?w=1400&q=80&auto=format&fit=crop`;
      balImg.alt = d.alt;
    };
    if (instant) return apply();
    clearTimeout(balTimer);
    res.classList.add('fade'); balImg.classList.add('swap');
    balTimer = setTimeout(() => {
      apply();
      const done = () => { res.classList.remove('fade'); balImg.classList.remove('swap'); };
      balImg.complete ? requestAnimationFrame(done) : (balImg.onload = done, setTimeout(done, 900));
    }, 380);
  };
  range.addEventListener('input', () => setBalance(+range.value));
  ticks.forEach(b => b.addEventListener('click', () => { range.value = b.dataset.v; setBalance(+b.dataset.v); }));
  setBalance(2, true);
  // pré-carrega as imagens da balança
  BAL.forEach(d => { const i = new Image(); i.src = `https://images.unsplash.com/${d.img}?w=1400&q=80&auto=format&fit=crop`; });

  /* ---------- Cards empilhados ---------- */
  const cards = $$('.card');
  const updateCards = () => {
    if (isMobile()) { cards.forEach(c => { c.style.transform = ''; c.style.filter = ''; }); return; }
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const r = next.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(next).top);
      const p = clamp(1 - (r.top - top) / (innerHeight * .8), 0, 1);
      c.style.transform = `scale(${1 - p * .06})`;
      c.style.filter = `brightness(${1 - p * .25})`;
    });
  };

  /* ---------- Princípios: trilha horizontal + linha ---------- */
  const flow = $('#principios'), track = $('#flowTrack'), svg = $('#flowSvg'), path = $('#flowPath'), dot = $('#flowDot'), flowBar = $('#flowBar');
  let pathLen = 0;
  const buildPath = () => {
    svg.style.width = '0px'; // mede só os painéis, sem a linha antiga
    const w = track.scrollWidth, h = track.offsetHeight;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.style.width = w + 'px';
    const panels = $$('.flow__panel', track);
    const last = panels.pop(); // painel final (citação + botão) tem destino próprio
    const tr = track.getBoundingClientRect();
    const bottomOf = el => Math.max(...[...el.children].map(c => c.getBoundingClientRect().bottom)) - tr.top;
    const mid = h / 2, amp = isMobile() ? h * .26 : h * .3;
    // começa por baixo do texto de abertura
    const startY = Math.min(Math.max(mid + amp * 1.1, bottomOf(panels[0]) + 48), h - 70);
    let d = `M 0 ${startY}`;
    let prevX = 0, prevY = startY;
    // no celular o texto ocupa a largura toda: a onda corre na faixa livre abaixo dele
    const band = isMobile() ? [Math.max(...panels.slice(1).map(bottomOf)) + 46, h - 92] : null;
    panels.forEach((p, i) => {
      const x = p.offsetLeft + p.offsetWidth * (i === 0 ? .9 : .5);
      let y = i === 0 ? startY - 8 : mid + (i % 2 ? amp : -amp);
      if (band && i > 0) y = i % 2 ? band[1] : band[0];
      else if (i > 0) { // o pico/vale nunca encosta no número nem no texto do painel
        const top = Math.min(...[...p.children].map(c => c.getBoundingClientRect().top)) - tr.top;
        y = i % 2 ? Math.min(Math.max(y, bottomOf(p) + 50), h - 70) : Math.max(Math.min(y, top - 50), 40);
      }
      const cx = (prevX + x) / 2;
      d += ` C ${cx} ${prevY}, ${cx} ${y}, ${x} ${y}`;
      prevX = x; prevY = y;
    });
    // destino final: desce no espaço antes da citação e termina por baixo do botão
    let l = Infinity, b = -Infinity;
    [...last.children].forEach(c => { const q = c.getBoundingClientRect(); if (q.width) { l = Math.min(l, q.left); b = Math.max(b, q.bottom); } });
    l -= tr.left; b -= tr.top;
    const endY = Math.min(b + (isMobile() ? 70 : 64), h - 70);
    const gap = l - (isMobile() ? 34 : 96);
    // termina sublinhando o botão, com a bolinha pousando ali
    // a curva desce inteira antes da citação e só então corre por baixo do botão
    const turnX = gap + (isMobile() ? 14 : 36);
    d += ` C ${gap - 40} ${prevY}, ${gap} ${endY - 40}, ${turnX} ${endY}`;
    d += ` Q ${l + 40} ${endY + 4}, ${l + (isMobile() ? 110 : 170)} ${endY}`;
    path.setAttribute('d', d);
    pathLen = path.getTotalLength();
    path.style.strokeDasharray = pathLen;
  };
  const updateFlow = () => {
    const r = flow.getBoundingClientRect();
    const total = flow.offsetHeight - innerHeight;
    const p = clamp(-r.top / total, 0, 1);
    const dist = track.scrollWidth - innerWidth;
    track.style.transform = `translate3d(${-p * dist}px,0,0)`;
    // a linha acompanha o centro da tela
    const viewX = p * dist + innerWidth * .62;
    // no fim da rolagem a bolinha chega exatamente ao destino final
    const maxView = (dist + innerWidth * .62) / track.scrollWidth;
    const lp = clamp(viewX / track.scrollWidth / maxView, 0, 1);
    path.style.strokeDashoffset = pathLen * (1 - lp);
    if (pathLen) { const pt = path.getPointAtLength(pathLen * lp); dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y); }
    flowBar.style.transform = `scaleX(${p})`;
  };

  /* ---------- Tabela: toque vira o elemento ---------- */
  $$('.el').forEach(el => el.addEventListener('click', () => {
    const on = !el.classList.contains('flip');
    $$('.el.flip').forEach(x => x.classList.remove('flip'));
    el.classList.toggle('flip', on);
  }));

  /* ---------- 20 anos ---------- */
  const years = $('#historia'), yearNum = $('#yearNum'), yearBar = $('#yearBar'), cap = $('#yearCaption');
  const tlItems = $$('#timeline li');
  const CAPS = { 2005: 'Antes da clínica, a formação.', 2006: 'Nasce a Corpo & Mente, na Asa Norte.', 2009: 'Pilates, RPG e fisioterapia sob o mesmo teto.', 2016: 'Dez anos cuidando de Brasília.', 2026: 'Em 2026, a Corpo & Mente completa 20 anos.' };
  let lastYear = 0;
  const updateYears = () => {
    const r = years.getBoundingClientRect();
    const p = clamp((-r.top + innerHeight * .15) / (years.offsetHeight - innerHeight * .9), 0, 1);
    const y = Math.round(2005 + p * 21);
    yearBar.style.transform = `scaleX(${p})`;
    if (y === lastYear) return;
    lastYear = y;
    yearNum.textContent = y;
    const capKey = Object.keys(CAPS).filter(k => +k <= y).pop();
    cap.textContent = CAPS[capKey];
    let last = null;
    tlItems.forEach(li => { const on = +li.dataset.year <= y; li.classList.toggle('on', on); li.classList.remove('last'); if (on) last = li; });
    if (last) last.classList.add('last');
  };

  /* ---------- Convênios ---------- */
  const list = $('#planList'), search = $('#planSearch'), empty = $('#planEmpty');
  const cell = (p, l, lbl) => `<span class="cov ${p.c.includes(l) ? 'cov--y' : 'cov--n'}" title="${lbl}">${p.c.includes(l) ? '✓' : '–'}<span class="cov__lbl">${lbl}</span></span>`;
  const renderPlans = q => {
    const nq = norm(q || '');
    const found = PLANS.filter(p => !nq || p.k.includes(nq) || nq.split(' ').every(w => p.k.includes(w)));
    list.innerHTML = found.map(p => `
      <li class="plan">
        <span class="plan__name">${p.n}${p.note ? `<small>${p.note}</small>` : ''}<button type="button" data-plan="${p.n}">Agendar com este plano</button></span>
        ${cell(p, 'F', 'Fisio')}${cell(p, 'R', 'RPG')}${cell(p, 'P', 'Pilates')}${cell(p, 'A', 'Acup.')}
      </li>`).join('');
    empty.hidden = found.length > 0;
    list.hidden = found.length === 0;
    $('#planAsk').dataset.convenio = q;
  };
  search.addEventListener('input', () => renderPlans(search.value));
  list.addEventListener('click', e => { const b = e.target.closest('[data-plan]'); if (b) openForm({ convenio: b.dataset.plan }); });
  renderPlans('');

  /* ---------- Scroll geral ---------- */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScrollHeader(); updateCards(); updateFlow(); updateYears(); wakeHero();
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  let rT;
  addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { buildPath(); onScroll(); }, 150); });
  document.fonts?.ready.then(() => { buildPath(); updateFlow(); });
  buildPath(); onScrollHeader(); updateCards(); updateFlow(); updateYears();

  /* =========================================================
     Formulário: a coluna que se alinha
     ========================================================= */
  const modal = $('#modal'), form = $('#leadForm'), spine = $('#spine');
  const verts = $$('.v', spine);
  const steps = $$('.step', form);
  const TOTAL = 6;
  let step = 1, lastFocus = null, waUrl = '';
  const IMPACT = ['', 'Quase nada', 'Um incômodo leve', 'Atrapalha às vezes', 'Atrapalha bastante', 'Está me limitando'];

  const setSpine = () => {
    verts.forEach((v, i) => {
      v.classList.toggle('ok', i < step - 1);
      v.classList.toggle('cur', i === step - 1 && step <= TOTAL);
    });
    spine.style.setProperty('--cord', Math.min(step - 1, TOTAL) / TOTAL);
    spine.classList.toggle('all', step > TOTAL);
    $('#stepNow').textContent = Math.min(step - 1, TOTAL);
  };

  const show = (n, back) => {
    steps.forEach(s => s.classList.remove('is-active', 'is-back'));
    const s = steps.find(x => +x.dataset.step === n);
    s.classList.add('is-active');
    if (back) s.classList.add('is-back');
    step = n;
    setSpine();
    form.scrollTop = 0;
    const f = s.querySelector('input:not([type=hidden]):not([type=range]), .btn--wine');
    if (f && !isMobile()) setTimeout(() => f.focus({ preventScroll: true }), 60);
  };

  const err = (msg) => { const e = steps.find(x => +x.dataset.step === step).querySelector('.step__err'); if (e) e.textContent = msg || ''; return !msg; };

  const val = name => (form.querySelector(`[name="${name}"]:checked`) || {}).value;
  const validate = () => {
    switch (step) {
      case 1: { const n = $('#fNome').value.trim(); if (n.length < 2) return err('Conta pra gente seu nome, por favor.'); $$('.hi-name').forEach(x => x.textContent = n.split(' ')[0]); return err(); }
      case 2: return val('modalidade') ? err() : err('Escolha uma opção para continuar.');
      case 3: return $$('[name=motivo]:checked', form).length ? err() : err('Marque pelo menos um item.');
      case 4: return true;
      case 5: {
        const pg = val('pagamento');
        if (!pg) return err('Escolha convênio ou particular.');
        if (pg === 'convenio' && $('#fPlano').value.trim().length < 2) return err('Qual é o seu convênio?');
        return err();
      }
      case 6: return val('periodo') ? err() : err('Escolha um período.');
    }
    return true;
  };

  form.addEventListener('click', e => {
    if (e.target.closest('[data-next]')) { if (validate()) show(step + 1); }
    if (e.target.closest('[data-prev]')) show(step - 1, true);
  });
  form.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('input[type=text]') && !e.target.closest('.plan-field')) { e.preventDefault(); if (validate()) show(step + 1); }
  });
  // avanço automático em escolhas únicas
  $$('[name=modalidade], [name=periodo]', form).forEach(r => r.addEventListener('change', () => {
    err();
    if (r.name === 'modalidade') setTimeout(() => { if (step === 2) show(3); }, 380);
  }));
  $$('[name=motivo]', form).forEach(c => c.addEventListener('change', () => err()));

  // passo 4: a balança do impacto
  const imp = $('#fImpacto'), wBeam = $('#wBeam'), wLoad = $('#wLoad');
  const setImpact = () => {
    const v = +imp.value;
    wBeam.style.setProperty('--t', (-(v - 1) * 4.5) + 'deg');
    wLoad.style.setProperty('--s', (24 + v * 10) + 'px');
    $('#wNum').textContent = v; $('#wText').textContent = IMPACT[v];
  };
  imp.addEventListener('input', setImpact); setImpact();

  // passo 5: convênio com sugestão e checagem
  const planField = $('#planField'), fPlano = $('#fPlano'), sug = $('#suggest'), planCheck = $('#planCheck');
  let hl = -1, matched = null;
  $$('[name=pagamento]', form).forEach(r => r.addEventListener('change', () => {
    err();
    planField.hidden = r.value !== 'convenio';
    if (r.value === 'convenio' && !isMobile()) fPlano.focus();
    if (r.value === 'particular') setTimeout(() => { if (step === 5) show(6); }, 380);
  }));
  const checkPlan = () => {
    const mod = val('modalidade'), q = norm(fPlano.value);
    const p = PLANS.find(x => x.k === q) || PLANS.find(x => q.length > 2 && x.k.startsWith(q));
    planCheck.className = 'plan-check';
    matched = p || null;
    if (!p || !q) { planCheck.textContent = q.length > 2 ? 'Vamos confirmar a cobertura do seu plano pelo WhatsApp.' : ''; return; }
    const key = MOD_KEY[mod];
    if (!key) { planCheck.textContent = `${p.n} está na nossa lista de convênios.`; planCheck.classList.add('yes'); return; }
    if (p.c.includes(key)) { planCheck.textContent = `✓ Boa notícia: ${p.n} cobre ${mod} aqui.`; planCheck.classList.add('yes'); }
    else {
      const other = Object.entries(MOD_KEY).filter(([, l]) => p.c.includes(l)).map(([m]) => m).join(', ');
      planCheck.textContent = `${p.n} não cobre ${mod} aqui, mas cobre ${other}. A gente te orienta.`; planCheck.classList.add('no');
    }
  };
  const renderSug = () => {
    const q = norm(fPlano.value); hl = -1;
    if (!q) { sug.innerHTML = ''; return; }
    sug.innerHTML = PLANS.filter(p => p.k.includes(q)).slice(0, 6).map(p => `<li role="option">${p.n}</li>`).join('');
  };
  fPlano.addEventListener('input', () => { renderSug(); checkPlan(); err(); });
  fPlano.addEventListener('keydown', e => {
    const items = $$('li', sug);
    if (e.key === 'ArrowDown' && items.length) { e.preventDefault(); hl = (hl + 1) % items.length; }
    else if (e.key === 'ArrowUp' && items.length) { e.preventDefault(); hl = (hl - 1 + items.length) % items.length; }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[hl]) { fPlano.value = items[hl].textContent; sug.innerHTML = ''; checkPlan(); }
      else if (validate()) show(6);
      return;
    } else return;
    items.forEach((li, i) => li.classList.toggle('hl', i === hl));
  });
  sug.addEventListener('mousedown', e => { const li = e.target.closest('li'); if (!li) return; e.preventDefault(); fPlano.value = li.textContent; sug.innerHTML = ''; checkPlan(); });
  fPlano.addEventListener('blur', () => setTimeout(() => sug.innerHTML = '', 150));

  // envio
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;
    const nome = $('#fNome').value.trim();
    const mod = val('modalidade');
    const motivos = $$('[name=motivo]:checked', form).map(c => c.value);
    const impacto = +imp.value;
    const pg = val('pagamento');
    const plano = pg === 'convenio' ? `Convênio ${matched ? matched.n : fPlano.value.trim()}` : 'Particular';
    const periodo = val('periodo');
    const msg =
`Olá! Me chamo ${nome} e vim pelo site da Corpo & Mente.

• Procuro: ${mod}
• Quero tratar: ${motivos.join(', ')}
• Impacto na rotina: ${impacto}/5 (${IMPACT[impacto].toLowerCase()})
• Atendimento: ${plano}
• Melhor período: ${periodo}

Gostaria de agendar uma avaliação.`;
    waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank', 'noopener');
    $('#waAgain').href = waUrl;
    $('#doneName').textContent = ', ' + nome.split(' ')[0];
    const rows = [['Modalidade', mod], ['Tratar', motivos.join(', ')], ['Impacto', `${impacto}/5 · ${IMPACT[impacto]}`], ['Atendimento', plano], ['Período', periodo]];
    $('#summary').innerHTML = rows.map(([k, v]) => `<li><span>${k}</span><b>${v.replace(/</g, '&lt;')}</b></li>`).join('');
    show(7);
  });

  const resetForm = () => {
    form.reset();
    planField.hidden = true; planCheck.textContent = ''; sug.innerHTML = '';
    $$('.hi-name').forEach(x => x.textContent = '');
    $$('.step__err', form).forEach(x => x.textContent = '');
    setImpact();
  };
  $('#restart').addEventListener('click', () => { resetForm(); show(1, true); });

  function openForm(pre = {}) {
    lastFocus = document.activeElement;
    if (step === 7) resetForm();
    if (pre.modalidade) {
      const r = form.querySelector(`[name=modalidade][value="${pre.modalidade}"]`);
      if (r) r.checked = true;
    }
    if (pre.convenio) {
      form.querySelector('[name=pagamento][value=convenio]').checked = true;
      planField.hidden = false; fPlano.value = pre.convenio; checkPlan();
    }
    modal.hidden = false;
    document.body.classList.add('lock');
    requestAnimationFrame(() => modal.classList.add('open'));
    show(1);
  }
  const closeForm = () => {
    modal.classList.remove('open');
    document.body.classList.remove('lock');
    setTimeout(() => { modal.hidden = true; }, 450);
    lastFocus?.focus?.({ preventScroll: true });
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open-form]');
    if (t) { e.preventDefault(); openForm({ modalidade: t.dataset.modalidade, convenio: t.dataset.convenio }); }
    if (e.target.closest('[data-close]')) closeForm();
  });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeForm();
    if (e.key === 'Tab') { // foco preso dentro do modal
      const f = $$('button, input, a[href], [tabindex]:not([tabindex="-1"])', modal).filter(x => x.offsetParent !== null && !x.disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
