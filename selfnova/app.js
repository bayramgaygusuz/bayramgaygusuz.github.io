/* Selfnova pilot prototipi çekirdeği: durum, yönlendirme, ortak yardımcılar.
   Görünüm dosyaları yalnız SN.register(...) ile ekran ekler; bu dosyaya dokunmaz.
   Sözleşme: prototip/ekip/SOZLESME.md */
window.SN = (function () {
  const D = window.SN_DATA || { skor: { boyutlar: [], siniflar: [], soruSeti: [], hekimler: [] }, hukuk: { kuralKartlari: [], senaryolar: [] }, tanima: { taslaklar: [], sohbet: [], ogrenilenKurallar: [] } };
  const KEY = 'selfnova-pilot-v1';
  const clone = o => JSON.parse(JSON.stringify(o));

  const ROLES = [
    { id: 'hekim', ad: 'Hekim', kisi: 'Doç. Dr. Selin Aydın', alt: 'Çocuk Endokrinolojisi' },
    { id: 'ekip', ad: 'Selfnova ekibi', kisi: 'Melek Okur', alt: 'İçerik ve ölçüm' },
    { id: 'hukuk', ad: 'Hukuk danışmanı', kisi: 'Av. Deniz Karaca', alt: 'Sağlık hukuku' },
    { id: 'yonetici', ad: 'Yönetici', kisi: 'Banu Yıldız', alt: 'Kurucu' }
  ];

  function seed() {
    return {
      v: 2,
      role: 'hekim',
      hekimId: 'h1',
      accepted: false,
      /* Hekimin (h1) pilot akışındaki ilerlemesi */
      akis: { profil: true, tarama: true, md: false, sohbet: 0, yanitlar: {}, dosyalar: [], ikiz: false },
      hekimler: clone(D.skor.hekimler || []),
      taslaklar: clone(D.tanima.taslaklar || []),
      kurallar: clone(D.tanima.ogrenilenKurallar || []),
      kartlar: clone(D.hukuk.kuralKartlari || []),
      senaryolar: clone(D.hukuk.senaryolar || []),
      test: null,
      geriBildirim: [],
      log: [
        { t: '1 Ara 10:05', kim: 'Banu Yıldız', eylem: 'Pilot hekim daveti gönderildi', detay: 'Doç. Dr. Selin Aydın' },
        { t: '2 Ara 14:20', kim: 'Av. Deniz Karaca', eylem: 'Kural kartları yayınlandı', detay: 'Sürüm 0.1 · ' + (D.hukuk.kuralKartlari || []).length + ' kart' },
        { t: '3 Ara 09:40', kim: 'Melek Okur', eylem: 'Soru seti onaylandı', detay: (D.skor.soruSeti || []).length + ' soru · 3 araç · 3 tekrar' }
      ]
    };
  }

  let state = seed();
  const views = {};

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* kayıt opsiyonel */ } }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      if (s && s.v === 2) Object.keys(s).forEach(k => { state[k] = s[k]; });
    } catch (e) { /* yok say */ }
  }
  function reset() {
    try { localStorage.removeItem(KEY); } catch (e) { }
    location.hash = '';
    location.reload();
  }

  /* ---------- metin yardımcıları ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function nl2br(s) { return esc(s).replace(/\n/g, '<br>'); }
  const AYLAR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  function now() {
    const d = new Date();
    return d.getDate() + ' ' + AYLAR[d.getMonth()] + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function today() { const d = new Date(); return d.getDate() + ' ' + AYLAR[d.getMonth()] + ' ' + d.getFullYear(); }
  function num(n) { return Number(n || 0).toLocaleString('tr-TR'); }
  function initials(ad) {
    return String(ad || '').replace(/(Prof\.|Doç\.|Dr\.|Uzm\.|Op\.|Av\.)/g, '').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  }
  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  /* Metni kaçışlar, verilen ifadeleri <mark> ile işaretler. phrases: string[]; cls: 'bad' | 'warn' */
  function mark(text, phrases, cls) {
    text = String(text || '');
    const finds = [];
    (phrases || []).forEach(p => {
      if (!p) return;
      let i = text.indexOf(p);
      while (i >= 0) { finds.push({ i: i, n: p.length }); i = text.indexOf(p, i + p.length); }
    });
    finds.sort((a, b) => a.i - b.i);
    let html = '', pos = 0;
    finds.forEach(f => {
      if (f.i < pos) return;
      html += nl2br(text.slice(pos, f.i)) + '<mark class="' + (cls || 'warn') + '">' + esc(text.slice(f.i, f.i + f.n)) + '</mark>';
      pos = f.i + f.n;
    });
    return html + nl2br(text.slice(pos));
  }

  /* Kural kartlarının "desenler" alanıyla kaba ön tarama: [{kart, ifade}] döner. */
  function scan(text) {
    const low = String(text || '').toLocaleLowerCase('tr-TR');
    const out = [];
    state.kartlar.forEach(k => {
      (k.desenler || []).forEach(d => {
        const dd = String(d).toLocaleLowerCase('tr-TR');
        if (!dd) return;
        /* Yalnız sözcük başında eşleş; kısa desenlerde (≤3 harf) sözcük sonu da aranır. */
        const harf = c => !!c && /[a-zçğıöşü0-9]/i.test(c);
        let i = low.indexOf(dd);
        while (i >= 0) {
          const once = low[i - 1], sonra = low[i + dd.length];
          if (!harf(once) && (dd.length > 3 || !harf(sonra))) { out.push({ kart: k, ifade: String(text).slice(i, i + dd.length) }); break; }
          i = low.indexOf(dd, i + 1);
        }
      });
    });
    return out;
  }

  /* Kelime düzeyinde basit fark: önce/sonra metinlerinden <del>/<ins> içeren HTML. */
  function diff(a, b) {
    const A = String(a || '').split(/(\s+)/), B = String(b || '').split(/(\s+)/);
    const n = A.length, m = B.length;
    const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    let i = 0, j = 0, html = '';
    while (i < n && j < m) {
      if (A[i] === B[j]) { html += esc(A[i]); i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) { html += '<del class="d">' + esc(A[i]) + '</del>'; i++; }
      else { html += '<ins class="d">' + esc(B[j]) + '</ins>'; j++; }
    }
    while (i < n) html += '<del class="d">' + esc(A[i++]) + '</del>';
    while (j < m) html += '<ins class="d">' + esc(B[j++]) + '</ins>';
    return html.replace(/\n/g, '<br>');
  }

  /* ---------- bildirim, kayıt, pencere ---------- */
  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2800);
  }
  function log(kim, eylem, detay) {
    state.log.unshift({ t: now(), kim: kim, eylem: eylem, detay: detay || '' });
    save();
  }
  /* Açık pencere: html = kutunun içi. opts.wide. Kapatma: [data-close] olan her öğe, arka plan tıklaması, Esc. Kutuyu döndürür. */
  function modal(html, opts) {
    const m = document.getElementById('modal');
    m.innerHTML = '<div class="box' + (opts && opts.wide ? ' wide' : '') + '" role="dialog" aria-modal="true">' + html + '</div>';
    m.hidden = false;
    const box = m.firstChild;
    m.onclick = ev => { if (ev.target === m || ev.target.closest('[data-close]')) closeModal(); };
    const f = box.querySelector('button, [href], input, textarea, select');
    if (f) f.focus();
    return box;
  }
  function closeModal() { const m = document.getElementById('modal'); m.hidden = true; m.innerHTML = ''; }

  /* ---------- alan yardımcıları ---------- */
  function hekim(id) { return state.hekimler.find(h => h.id === (id || state.hekimId)) || state.hekimler[0]; }
  function rol() { return ROLES.find(r => r.id === state.role) || ROLES[0]; }
  function kisi() { return rol().kisi; }
  function boyut(id) { return (D.skor.boyutlar || []).find(b => b.id === id); }
  function soru(id) { return (D.skor.soruSeti || []).find(q => q.id === id); }
  /* Soru metnindeki yer tutucuları hekime göre doldurur. */
  function soruMetni(q, h) {
    h = h || hekim();
    return String(q && q.metin || '').replace(/\{uzmanlik\}/g, h.uzmanlik || '').replace(/\{sehir\}/g, h.sehir || '').replace(/\{ad\}/g, h.ad || '').replace(/\{konu\}/g, h.odakKonu || '').replace(/\{kurum\}/g, h.kurum || '');
  }
  function kart(id) { return state.kartlar.find(k => k.id === id); }
  function sinif(skor) {
    const s = (D.skor.siniflar || []).find(x => skor >= x.alt && skor <= x.ust);
    return s || { ad: '', aciklama: '' };
  }
  /* Boyut puanlarından skoru yeniden hesaplar (ağırlıklı ortalama × 10). */
  function hesapla(h) {
    let t = 0, w = 0;
    (D.skor.boyutlar || []).forEach(b => { const v = (h.boyutSkorlari || {})[b.id]; if (v != null) { t += v * b.agirlik; w += b.agirlik; } });
    return w ? Math.round(t / w * 10) : 0;
  }

  const DURUM = {
    'etik-ajanda': { ad: 'Etik denetimde', cls: 'info' },
    'hukukta': { ad: 'Hukuk onayında', cls: 'warn' },
    'hekimde': { ad: 'Onayınızı bekliyor', cls: 'warn' },
    'onaylandi': { ad: 'Onaylandı', cls: 'ok' },
    'yayinlandi': { ad: 'Yayınlandı', cls: 'ok' },
    'iade': { ad: 'Düzeltmeye döndü', cls: 'bad' }
  };
  /* Taslak durumu rozeti. Hekim dışındaki rollerde "Onayınızı bekliyor" yerine "Hekim onayında" yazar. */
  function durumChip(d) {
    const x = DURUM[d] || { ad: d, cls: '' };
    const ad = (d === 'hekimde' && state.role !== 'hekim') ? 'Hekim onayında' : x.ad;
    return '<span class="chip ' + x.cls + '">' + esc(ad) + '</span>';
  }

  /* Yarım daire skor göstergesi (SVG). skor 0-1000, aralik ±. */
  /* Beş sınıf bandı: kırmızıdan yeşile. */
  const BANT = ['#C4544F', '#DB8A3C', '#D8B63A', '#7FB866', '#2F8A63'];
  function bantNo(skor) { const c = (D.skor && D.skor.siniflar) || []; for (let i = 0; i < c.length; i++) if (skor >= c[i].alt && skor <= c[i].ust) return i; return Math.min(4, Math.floor(skor / 200)); }
  function gauge(skor, aralik, label) {
    const R = 120, cx = 150, cy = 150, pt = v => { const a = Math.PI * (1 - v / 1000); return [cx + R * Math.cos(a), cy - R * Math.sin(a)]; };
    const sinir = (D.skor && D.skor.siniflar) || []; const arc = (v1, v2) => { const p1 = pt(v1), p2 = pt(v2); return 'M' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1); };
    const lo = Math.max(0, skor - (aralik || 0)), hi = Math.min(1000, skor + (aralik || 0));
    const n = pt(skor);
    return '<svg class="gauge" viewBox="0 0 300 180" role="img" aria-label="Skor ' + skor + (aralik ? ', artı eksi ' + aralik : '') + '">' +
      BANT.map((c, i) => '<path d="' + arc((sinir[i] ? sinir[i].alt : i * 200) + (i ? 5 : 0), (sinir[i] ? sinir[i].ust + 1 : (i + 1) * 200) - (i < 4 ? 5 : 0)) + '" fill="none" stroke="' + c + '" stroke-width="18" stroke-linecap="butt"' + (bantNo(skor) === i ? '' : ' opacity=".28"') + '/>').join('') +
      (aralik ? '<path d="' + arc(lo, hi) + '" fill="none" stroke="var(--blueInk)" stroke-width="6" stroke-linecap="round" opacity=".55" transform="translate(0,-16)"/>' : '') +
      '<circle cx="' + n[0].toFixed(1) + '" cy="' + n[1].toFixed(1) + '" r="9" fill="var(--surface)" stroke="var(--ink)" stroke-width="4"/>' +
      '<text x="150" y="128" text-anchor="middle" font-size="46" font-weight="700">' + skor + '</text>' +
      '<text x="150" y="152" text-anchor="middle" font-size="14" fill="var(--soft)" style="fill:var(--soft)">' + (aralik ? '± ' + aralik + ' · ' : '') + esc(label || '1000 üzerinden') + '</text>' +
      '<text x="30" y="174" text-anchor="middle" font-size="12" style="fill:var(--soft)">0</text><text x="270" y="174" text-anchor="middle" font-size="12" style="fill:var(--soft)">1000</text></svg>';
  }
  /* Yatay çubuk: 0-100. */
  function bar(v, cls) { return '<div class="bar"><i style="width:' + Math.max(0, Math.min(100, v)) + '%' + (cls ? ';background:var(--' + cls + ')' : '') + '"></i></div>'; }

  /* ---------- menü ve yönlendirme ---------- */
  const ICONS = {
    baslangic: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
    rapor: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    tanima: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    ikiz: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9.5" r="2.5"/><path d="M17 14.5a5 5 0 0 1 4.5 5"/>',
    icerikler: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    brif: '<path d="M4 5h16v14H4z"/><path d="M4 7l8 6 8-6"/>',
    hesap: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    hekimler: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20a6 6 0 0 1 12 0M14.5 20a4.5 4.5 0 0 1 7.5-3.4"/>',
    olcum: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    kuyruk: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    onay: '<path d="M9 12l2 2 4-4"/><rect x="4" y="4" width="16" height="16" rx="3"/>',
    kurallar: '<path d="M12 3v18M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
    senaryolar: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
    yonetim: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>',
    kayit: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  function icon(name) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '<circle cx="12" cy="12" r="3"/>') + '</svg>'; }

  /* route = '#' sonrası ad. def: { title, short?, roles:[...], order, icon?, badge?:()=>sayı, hidden?, render(el, param) }
     '#rota/param' biçimindeki adreslerde param ikinci argüman olarak gelir. */
  function register(route, def) { views[route] = Object.assign({ route: route, order: 50, roles: ['hekim'] }, def); }
  function menuFor(role) { return Object.values(views).filter(v => v.roles.indexOf(role) >= 0 && !v.hidden).sort((a, b) => a.order - b.order); }
  function parse() { const h = (location.hash || '').replace('#', ''); const i = h.indexOf('/'); return i < 0 ? { r: h, p: '' } : { r: h.slice(0, i), p: decodeURIComponent(h.slice(i + 1)) }; }
  function defaultRoute() { const m = menuFor(state.role); return m.length ? m[0].route : ''; }
  function go(route) { if (location.hash === '#' + route) render(); else location.hash = '#' + route; }

  function renderNav(cur) {
    const items = menuFor(state.role);
    document.getElementById('nav').innerHTML = items.map(v => {
      const b = v.badge ? v.badge() : 0;
      return '<a href="#' + v.route + '" class="' + (v.route === cur ? 'on' : '') + '"' + (v.route === cur ? ' aria-current="page"' : '') + '>' + icon(v.icon || v.route) + '<span class="t">' + esc(v.title) + '</span>' + (b ? '<span class="cnt">' + b + '</span>' : '') + '</a>';
    }).join('');
    document.getElementById('tabs').innerHTML = items.map(v => '<a href="#' + v.route + '" class="' + (v.route === cur ? 'on' : '') + '">' + icon(v.icon || v.route) + '<span>' + esc(v.short || v.title) + '</span></a>').join('');
    const r = rol();
    document.getElementById('who').innerHTML = '<div class="ava">' + esc(initials(r.kisi)) + '</div><div><b>' + esc(r.kisi) + '</b><span>' + esc(r.alt) + '</span></div>';
  }

  function render() {
    const main = document.getElementById('main');
    const at = parse();
    let v = views[at.r];
    if (!v) { v = views[defaultRoute()]; }
    if (v && v.roles.indexOf(state.role) < 0) { state.role = v.roles[0]; syncRole(); save(); }
    renderNav(v ? v.route : '');
    main.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'view';
    main.appendChild(wrap);
    if (!v) { wrap.innerHTML = '<div class="empty">Ekran bulunamadı.</div>'; return; }
    try { v.render(wrap, at.p); } catch (e) { wrap.innerHTML = '<div class="empty">Bu ekran çizilemedi: ' + esc(e.message) + '</div>'; console.error(e); }
    window.scrollTo(0, 0);
  }

  function syncRole() { ['roleSel', 'roleSelM'].forEach(id => { const s = document.getElementById(id); if (s) s.value = state.role; }); }
  function setRole(id) { state.role = id; save(); syncRole(); location.hash = '#' + defaultRoute(); render(); }

  /* İlk açılış: görünüm seçimi ve çerçeve. */
  function gate() {
    const g = document.getElementById('gate');
    if (state.accepted) { g.hidden = true; return; }
    g.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-labelledby="gateT">' +
      '<h2 class="h2" id="gateT">Selfnova pilotuna hoş geldiniz</h2>' +
      '<p class="muted">Bu, pilot sürümün tıklanabilir prototipidir. Ekranlar ve akışlar gerçek üründeki gibidir; kişiler, kurumlar ve ölçümler temsilidir.</p>' +
      '<p class="h3">Hangi gözle bakmak istersiniz?</p>' +
      '<div class="grid2">' + ROLES.map(r => '<button class="btn" data-role="' + r.id + '" style="justify-content:flex-start;height:auto;padding:12px 14px;text-align:left"><span><b>' + esc(r.ad) + '</b><br><span class="muted small">' + esc(r.kisi) + '</span></span></button>').join('') + '</div>' +
      '<p class="note">Görünümü sol üstteki listeden istediğiniz an değiştirebilirsiniz.</p></div>';
    g.hidden = false;
    g.querySelectorAll('[data-role]').forEach(b => b.addEventListener('click', () => { state.accepted = true; g.hidden = true; setRole(b.dataset.role); }));
  }

  function start() {
    load();
    ['roleSel', 'roleSelM'].forEach(id => {
      const s = document.getElementById(id);
      s.innerHTML = ROLES.map(r => '<option value="' + r.id + '">' + esc(r.ad) + '</option>').join('');
      s.addEventListener('change', () => setRole(s.value));
    });
    syncRole();
    const rl = document.getElementById('resetLink');
    if (rl) rl.addEventListener('click', ev => { ev.preventDefault(); reset(); });
    window.addEventListener('hashchange', render);
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !document.getElementById('modal').hidden) closeModal(); });
    render();
    gate();
  }

  return {
    D, ROLES, get state() { return state; }, views,
    register, go, render, save, reset, setRole,
    esc, nl2br, now, today, num, initials, wait, mark, scan, diff,
    toast, log, modal, closeModal,
    hekim, rol, kisi, boyut, soru, soruMetni, kart, sinif, hesapla,
    durumChip, gauge, BANT, bantNo, bar, icon, start
  };
})();
