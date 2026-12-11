/* Hukuk ve yönetici ekranları: onay kuyruğu, kural kartları, senaryolar ve test, pilot özeti, denetim kaydı.
   Kalıcı alanlar: state.x_hukuk (ogretilenler, kararlar, gelis, surum, testGecmisi, sayac), state.x_yonetim (kullanicilar). */
(function () {
  'use strict';
  if (!window.SN) return;
  const SN = window.SN;
  const esc = SN.esc;

  /* ---------- stil ---------- */
  if (!document.getElementById('css-hukuk-yonetim')) {
    const st = document.createElement('style');
    st.id = 'css-hukuk-yonetim';
    st.textContent = [
      '.hy-col{display:flex;flex-direction:column;gap:14px}',
      '.hy-kart{text-align:left;font:inherit;color:inherit;cursor:pointer;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px;box-shadow:var(--shadow);min-height:44px;width:100%}',
      '.hy-kart:hover{border-color:var(--blue)}',
      '.hy-kart:focus-visible{outline:2px solid var(--blue);outline-offset:2px}',
      '.hy-clamp{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
      '.hy-wrap{overflow-wrap:anywhere}',
      '.hy-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}',
      '.hy-kpis .panel{gap:6px;padding:14px}',
      '.hy-ex{border-left:3px solid var(--line);padding:6px 0 6px 12px;font-size:14px;overflow-wrap:anywhere}',
      '.hy-ex.bad{border-color:var(--red)}.hy-ex.warn{border-color:var(--orange)}.hy-ex.ok{border-color:var(--green)}',
      '.hy-ex b{display:block;font-size:12px;color:var(--soft);font-weight:600;margin-bottom:2px}',
      '.hy-pat{display:inline-flex;align-items:center;gap:2px;font-size:13px;background:var(--surface2);border:1px solid var(--line);border-radius:999px;padding:2px 2px 2px 10px;overflow-wrap:anywhere}',
      '.hy-x{background:none;border:0;color:var(--soft);cursor:pointer;font:600 16px Inter,sans-serif;min-width:32px;min-height:32px;border-radius:50%;line-height:1}',
      '.hy-x:hover{background:var(--redBg);color:var(--red)}',
      '.hy-x:focus-visible{outline:2px solid var(--blue)}',
      '.hy-err{color:var(--red);font-size:13.5px;font-weight:500}',
      '.hy-seg{display:flex;flex-wrap:wrap;gap:8px}',
      '.hy-seg .btn[aria-pressed=true]{background:var(--blueBg);border-color:var(--blue);color:var(--blueInk)}',
      '.hy-big{font-family:Figtree,sans-serif;font-size:30px;font-weight:600;line-height:1}',
      '.hy-big.bad{color:var(--red)}.hy-big.ok{color:var(--green)}',
      '.hy-back{display:inline-flex;align-items:center;gap:4px;font-size:14px;text-decoration:none;color:var(--soft);min-height:32px}',
      '.hy-back:hover{color:var(--blueInk)}',
      '.hy-ctl{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}',
      '.hy-ctl .field{flex:1 1 160px}',
      '.hy-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 14px}',
      '@media(max-width:820px){.hy-opts{grid-template-columns:minmax(0,1fr)}.hy-x{min-width:40px;min-height:40px}.hy-pat{padding-block:0}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ---------- ortak yardımcılar ---------- */
  const KARAR = {
    uygun: { ad: 'Uygun', cls: 'ok' },
    duzeltilmeli: { ad: 'Düzeltilmeli', cls: 'warn' },
    yayinlanamaz: { ad: 'Yayınlanamaz', cls: 'bad' }
  };
  const karAd = k => (KARAR[k] ? KARAR[k].ad : String(k || '—'));
  const karAdKucuk = k => karAd(k).toLocaleLowerCase('tr-TR');
  const karChip = k => '<span class="chip ' + (KARAR[k] ? KARAR[k].cls : '') + '">' + esc(karAd(k)) + '</span>';
  const chip = (cls, text) => '<span class="chip ' + cls + '">' + esc(text) + '</span>';
  const seviyeChip = s => s === 'sinirda' ? chip('warn', 'Sınırda') : chip('bad', 'Yasak');
  const pad = n => String(n).padStart(2, '0');
  const S = () => SN.state;
  const arr = a => (Array.isArray(a) ? a : []);

  function sureYaz(h) {
    if (h == null || isNaN(h)) return '—';
    if (h < 1) return Math.max(1, Math.round(h * 60)) + ' dk';
    return (Math.round(h * 10) / 10).toString().replace('.', ',') + ' sa';
  }
  function taslak(id) { return arr(S().taslaklar).find(t => t.id === id); }

  /* Hukuk durumu: yoksa tohumla. */
  function X() {
    const s = S();
    const x = s.x_hukuk = s.x_hukuk || {};
    if (!Array.isArray(x.ogretilenler)) x.ogretilenler = [];
    if (!Array.isArray(x.testGecmisi)) x.testGecmisi = [];
    if (!x.gelis || typeof x.gelis !== 'object') {
      x.gelis = {};
      arr(s.taslaklar).forEach(t => { if (t.durum === 'hukukta') x.gelis[t.id] = Date.now() - 3.2 * 3600000; });
    }
    if (!x.surum) x.surum = { n: 1, t: '2 Ara 14:20', kim: 'Av. Deniz Karaca', not: 'İlk yayın' };
    if (!x.sayac) x.sayac = 0;
    if (!Array.isArray(x.kararlar)) {
      x.kararlar = [];
      const tohum = [['D3', '9 Ara 11:45', 20.2], ['D6', '7 Ara 09:30', 4.5], ['D2', '6 Ara 15:05', 3], ['D1', '4 Ara 10:20', 5.5]];
      tohum.forEach(a => {
        const t = taslak(a[0]);
        if (!t) return;
        const h = SN.hekim(t.hekimId);
        x.kararlar.push({ taslakId: t.id, baslik: t.baslik, ajan: (t.etikSonuc && t.etikSonuc.karar) || 'uygun', hukuk: 'uygun', t: a[1], kim: 'Av. Deniz Karaca', gerekce: '', ifade: '', kart: '', sure: a[2], uzm: h ? h.uzmanlik : '', kacirma: false });
      });
    }
    return x;
  }
  function kartlar() { const s = S(); if (!Array.isArray(s.kartlar)) s.kartlar = []; return s.kartlar; }
  function senaryolar() { const s = S(); if (!Array.isArray(s.senaryolar)) s.senaryolar = []; return s.senaryolar; }

  function uyum() {
    const k = X().kararlar;
    const n = k.length;
    const ayni = k.filter(a => a.ajan === a.hukuk).length;
    const kacirma = k.filter(a => a.ajan === 'uygun' && a.hukuk !== 'uygun').length;
    let seri = 0;
    for (let i = 0; i < k.length; i++) { if (k[i].ajan === 'uygun' && k[i].hukuk !== 'uygun') break; seri++; }
    return { n: n, ayni: ayni, oran: n ? Math.round(ayni / n * 100) : null, kacirma: kacirma, seri: seri };
  }
  function farkMetni(ajan, hukuk, ozne) {
    if (ajan === hukuk) return 'Ajan ve ' + (ozne || 'siz') + ' aynı kararı verdiniz: ' + karAdKucuk(hukuk) + '.';
    return 'Ajan ' + karAdKucuk(ajan) + ' demişti; ' + (ozne || 'siz') + ' ' + karAdKucuk(hukuk) + ' dediniz.';
  }

  /* Kural seti sürümü: her kart değişikliği seti bir sürüm ilerletir. */
  function kartKaydet(k, not) {
    const x = X();
    k.surum = (k.surum || 1) + 1;
    k.surumNotu = not || '';
    k.degisti = SN.now();
    x.surum.n = (x.surum.n || 1) + 1;
    x.surum.t = SN.now();
    x.surum.kim = SN.kisi();
    x.surum.not = (k.id + ': ' + (not || 'güncellendi'));
    SN.save();
  }
  function surumYaz() { return '0.' + (X().surum.n || 1); }

  /* Küçük pencere yardımcıları */
  function modalBasla(html, wide, baslikId) {
    const box = SN.modal(html, { wide: !!wide });
    if (baslikId) box.setAttribute('aria-labelledby', baslikId);
    return box;
  }
  function mhead(id, title, sub) {
    return '<div class="mhead"><div><h2 class="h2" id="' + id + '">' + esc(title) + '</h2>' + (sub ? '<div class="muted small">' + sub + '</div>' : '') + '</div><button class="btn ghost" data-close type="button">Kapat</button></div>';
  }
  function onayPenceresi(baslik, govde, okEtiket, onOk, okCls) {
    const box = modalBasla(mhead('hy-ct', baslik) + '<div class="small">' + govde + '</div>' +
      '<div class="row"><button class="btn ' + (okCls || 'primary') + '" id="hy-ok" type="button">' + esc(okEtiket) + '</button><button class="btn" data-close type="button">Vazgeç</button></div>', false, 'hy-ct');
    box.querySelector('#hy-ok').addEventListener('click', () => { SN.closeModal(); onOk(); });
  }

  /* ======================================================================
     ONAY KUYRUĞU
     ====================================================================== */
  function devirHtml() {
    const u = uyum();
    const x = X();
    const uzm = {};
    arr(S().hekimler).forEach(h => { if (h.uzmanlik) uzm[h.uzmanlik] = 0; });
    x.kararlar.forEach(k => { if (k.uzm) uzm[k.uzm] = (uzm[k.uzm] || 0) + 1; });
    const uzmAd = Object.keys(uzm);
    const uzmTam = uzmAd.filter(a => uzm[a] >= 10).length;
    const sat = [
      { l: 'İçerik sayısı (en az 150)', v: u.n + ' / 150', p: u.n / 150 * 100, ok: u.n >= 150 },
      { l: 'Ardışık sıfır kaçırma (50 içerik)', v: Math.min(u.seri, 50) + ' / 50', p: Math.min(u.seri, 50) / 50 * 100, ok: u.seri >= 50 },
      { l: 'Genel uyuşma (%90 üstü)', v: u.oran == null ? '—' : '%' + u.oran, p: u.oran || 0, ok: u.oran != null && u.oran >= 90 },
      { l: 'Uzmanlık kapsamı (her birinden 10 örnek)', v: uzmTam + ' / ' + uzmAd.length + ' uzmanlık', p: uzmAd.length ? uzmTam / uzmAd.length * 100 : 0, ok: uzmAd.length > 0 && uzmTam === uzmAd.length }
    ];
    const hazir = sat.every(s => s.ok);
    return '<div class="panel"><div class="row between"><h2 class="h3">Ajana devir ölçütü</h2>' + (hazir ? chip('ok', 'Ölçüt karşılandı') : chip('info', 'Gölge dönem · devir yok')) + '</div>' +
      sat.map(s => '<div><div class="row between"><span class="small">' + esc(s.l) + '</span><b class="small">' + esc(s.v) + '</b></div>' + SN.bar(s.p, s.ok ? 'green' : '') + '</div>').join('') +
      '<p class="note">Devirden sonra içeriklerin rastgele %10\'u hukukçuya gitmeye devam eder; tek bir kaçırma devri askıya alır. Sınırda ve yayınlanamaz kararlar her zaman hukukçuda kalır.</p></div>';
  }
  function uyumHtml() {
    const u = uyum();
    return '<div class="panel"><h2 class="h3">Ajan ve hukukçu uyuşması</h2>' +
      '<div class="row" style="align-items:flex-end;gap:18px"><div><div class="hy-big ' + (u.oran != null && u.oran >= 90 ? 'ok' : '') + '">' + (u.oran == null ? '—' : '%' + u.oran) + '</div><div class="muted small">' + u.n + ' kararın ' + u.ayni + '\'inde aynı sonuç</div></div>' +
      '<div><div class="hy-big ' + (u.kacirma ? 'bad' : 'ok') + '">' + u.kacirma + '</div><div class="muted small">kaçırılan ihlal</div></div>' +
      '<div><div class="hy-big">' + u.seri + '</div><div class="muted small">ardışık kaçırmasız karar</div></div></div>' +
      '<div class="seal">Pilotta her içerik hukukçudan geçer. Ajanın sonucu yalnız öneridir; "onaylandı" anlamına gelmez.</div></div>';
  }

  function onayListe(el) {
    const s = S();
    const x = X();
    const bekleyen = arr(s.taslaklar).filter(t => t.durum === 'hukukta');
    let yeni = false;
    bekleyen.forEach(t => { if (!x.gelis[t.id]) { x.gelis[t.id] = Date.now(); yeni = true; } });
    if (yeni) SN.save();
    const etikte = arr(s.taslaklar).filter(t => t.durum === 'etik-ajanda').length;

    const bekHtml = bekleyen.length ? '<div class="list">' + bekleyen.map(t => {
      const h = SN.hekim(t.hekimId);
      const ajan = t.etikSonuc && t.etikSonuc.karar;
      const bek = (Date.now() - (x.gelis[t.id] || Date.now())) / 3600000;
      return '<a class="it" href="#onay/' + encodeURIComponent(t.id) + '"><div class="grow"><b>' + esc(t.baslik) + '</b>' +
        '<div class="muted small">' + esc(h ? h.ad : '') + ' · ' + esc(t.kanal || '') + ' · bekleme ' + esc(sureYaz(bek)) + '</div></div>' +
        '<div class="row" style="justify-content:flex-end">' + (ajan ? '<span class="muted small">Ajan önerisi</span>' + karChip(ajan) : '') + '</div></a>';
    }).join('') + '</div>' : '<div class="empty">Hukuk onayı bekleyen içerik yok.' + (etikte ? ' ' + etikte + ' içerik etik denetimde; denetim bitince burada görünür.' : ' Yeni içerik etik denetimden geçince burada görünür.') + '</div>';

    const kar = x.kararlar.slice(0, 8);
    const karHtml = kar.length ? '<div class="list">' + kar.map(k => {
      const ayni = k.ajan === k.hukuk;
      const durum = k.kacirma ? chip('bad', 'Kaçırılan ihlal') : (ayni ? chip('ok', 'Ajanla uyuştu') : chip('warn', 'Ajanla uyuşmadı'));
      const var_ = taslak(k.taslakId);
      const tag = var_ ? 'a' : 'div';
      return '<' + tag + ' class="it"' + (var_ ? ' href="#onay/' + encodeURIComponent(k.taslakId) + '"' : '') + '><div class="grow"><b>' + esc(k.baslik) + '</b>' +
        '<div class="muted small">' + esc(farkMetni(k.ajan, k.hukuk)) + '</div>' +
        '<div class="muted small">' + esc(k.t) + ' · ' + esc(k.kim) + '</div></div><div class="row" style="justify-content:flex-end">' + karChip(k.hukuk) + durum + '</div></' + tag + '>';
    }).join('') + '</div>' : '<div class="empty">Henüz karar yok.</div>';

    const og = x.ogretilenler;
    const ogHtml = og.length ? '<div class="list">' + og.slice(0, 12).map(o =>
      '<div class="it"><div class="grow"><b>' + esc(o.baslik) + '</b>' +
      '<div class="muted small">' + (o.tur === 'senaryo' ? 'Senaryo' : 'İçerik') + ' · ajan: ' + esc(karAdKucuk(o.ajan)) + ', doğrusu: ' + esc(karAdKucuk(o.hukuk)) + ' · ' + esc(o.t) + '</div>' +
      (o.ifade ? '<div class="small hy-wrap">İfade: "' + esc(o.ifade) + '"</div>' : '') +
      (o.gerekce ? '<div class="small muted hy-wrap">' + esc(o.gerekce) + '</div>' : '') +
      '</div>' + (o.kart ? chip('info', o.kart) : '') + '</div>').join('') + '</div>' +
      (og.length > 12 ? '<p class="note">Son 12 kayıt gösteriliyor; toplam ' + og.length + '.</p>' : '')
      : '<div class="empty">Ajana henüz bir şey öğretmediniz. Bir karar verirken "Bu kararı ajana öğret" kutusu işaretliyse karar buraya eklenir.</div>';

    el.innerHTML = '<div class="vhead"><div><h1 class="h1">Onay kuyruğu</h1><div class="sub">Etik ajanın önerisini kendi kararınızla doğrularsınız. Pilotta her içerik hukukçudan geçer.</div></div></div>' +
      '<div class="grid2">' + uyumHtml() + devirHtml() + '</div>' +
      '<div class="panel"><h2 class="h3">Sizi bekleyenler <span class="muted small">(' + bekleyen.length + ')</span></h2>' + bekHtml + '</div>' +
      '<div class="panel"><h2 class="h3">Son kararlar</h2>' + karHtml + '</div>' +
      '<div class="panel"><h2 class="h3">Ajanın öğrendikleri <span class="muted small">(' + og.length + ')</span></h2>' + ogHtml + '</div>';
  }

  function ifadeler(t) { return arr(t.etikSonuc && t.etikSonuc.isaretliIfadeler).filter(Boolean); }

  function onayDetay(el, id) {
    const t = taslak(id);
    if (!t) {
      el.innerHTML = '<div class="vhead"><div><h1 class="h1">Onay kuyruğu</h1></div></div><div class="empty">Bu içerik bulunamadı. <a href="#onay">Kuyruğa dön</a></div>';
      return;
    }
    const x = X();
    const h = SN.hekim(t.hekimId);
    const flagged = ifadeler(t);
    const hits = SN.scan(t.metin);
    const gruplar = {};
    hits.forEach(a => {
      const g = gruplar[a.kart.id] = gruplar[a.kart.id] || { kart: a.kart, list: [] };
      if (g.list.indexOf(a.ifade) < 0) g.list.push(a.ifade);
    });
    const gl = Object.keys(gruplar).map(k => gruplar[k]);
    const sinirda = gl.some(g => g.kart.seviye === 'sinirda');
    const ajan = (t.etikSonuc && t.etikSonuc.karar) || 'uygun';
    const kaydi = x.kararlar.find(k => k.taslakId === t.id);
    const karar = t.hukukKarari || null;
    const kamu = h && (h.kurumTuru === 'devlet' || h.kurumTuru === 'universite') && /hastane|üniversite|klinik|poliklinik|kurum/i.test(t.metin || '');
    const bekliyor = t.durum === 'hukukta';
    const bayrak = flagged.length + gl.length > 0;

    const kaynak = arr(t.kaynaklar).length ? '<details><summary>Kaynaklar (' + t.kaynaklar.length + ')</summary><ul class="small" style="margin:6px 0 0;padding-left:18px">' + t.kaynaklar.map(k => '<li class="hy-wrap">' + esc(typeof k === 'string' ? k : (k && (k.baslik || k.ad)) || '') + '</li>').join('') + '</ul></details>' : '';
    const scanHtml = gl.length ? '<div class="list">' + gl.map(g =>
      '<button class="it" type="button" data-kart="' + esc(g.kart.id) + '" style="padding-inline:0"><div class="grow"><b>' + esc(g.kart.id + ' · ' + g.kart.ad) + '</b>' +
      '<div class="muted small hy-wrap">' + g.list.map(i => '"' + esc(i) + '"').join(', ') + '</div></div>' + seviyeChip(g.kart.seviye) + '</button>').join('') + '</div>' +
      '<p class="note">Ön tarama kelime eşleşmesidir, bağlamı okumaz; karar sizindir. Karta tıklayınca ayrıntısı açılır.</p>'
      : '<div class="muted small">Kural kartı desenlerinde eşleşme çıkmadı.</div>';

    const ajanPanel = '<div class="panel"><div class="row between"><h2 class="h3">Etik ajan</h2>' + durumHtml(t) + '</div>' +
      '<div class="row"><span class="muted small">Ajan önerisi</span>' + karChip(ajan) + '</div>' +
      '<p class="small">' + esc((t.etikSonuc && t.etikSonuc.not) || 'Ajan notu yok.') + '</p>' +
      (sinirda ? '<div class="seal">Sınırda seviyeli bir kart tetiklendi; ajan sonucu ne olursa olsun içerik hukukçu kararı olmadan ilerlemez.</div>' : '') + '</div>';
    const kamuPanel = kamu ? '<div class="panel orange"><h2 class="h3">Kamu ve üniversite hekimi</h2><p class="small">Metinde kurum adı ya da kurum olanakları geçiyor. Kamuda kurum adı ve görüntüsü kurum iznine bağlı olabilir; ihlal disiplin işlemi doğurabilir.</p>' +
      '<label class="check"><input type="checkbox" id="hy-izin"' + (karar && karar.izin ? ' checked' : '') + (bekliyor ? '' : ' disabled') + '><span>Kurum izninin bulunduğunu hekimden teyit ettim</span></label></div>' : '';

    el.innerHTML = '<div class="vhead"><div><a class="hy-back" href="#onay">Onay kuyruğuna dön</a><h1 class="h1">' + esc(t.baslik) + '</h1><div class="sub">' + esc((h ? h.ad : '') + ' · ' + (t.kanal || '') + (t.hedefAlan ? ' · ' + t.hedefAlan : '') + (t.tur ? ' · ' + t.tur : '')) + '</div></div></div>' +
      '<div class="split"><div class="hy-col">' +
      '<div class="panel"><h2 class="h3">Metin</h2><div class="prose hy-wrap">' + SN.mark(t.metin, flagged, 'bad') + '</div>' +
      (flagged.length ? '<p class="note">Kırmızı işaretli ' + flagged.length + ' ifadeyi etik ajan işaretledi.</p>' : '<p class="note">Etik ajan işaretli ifade bulmadı.</p>') + kaynak + '</div>' +
      '<div class="panel"><h2 class="h3">Ön tarama eşleşmeleri</h2>' + scanHtml + '</div></div>' +
      '<div class="hy-col">' + ajanPanel + kamuPanel + '<div id="hy-karar"></div></div></div>';

    el.querySelectorAll('[data-kart]').forEach(b => b.addEventListener('click', () => kartPenceresi(b.dataset.kart)));

    const kutu = el.querySelector('#hy-karar');
    if (!bekliyor) {
      const rec = kaydi;
      let html = '<div class="panel"><h2 class="h3">Hukuk kararı</h2>';
      if (rec) {
        html += '<div class="row">' + karChip(rec.hukuk) + (rec.kacirma ? chip('bad', 'Kaçırılan ihlal') : '') + '</div>' +
          '<p class="small"><b>' + esc(farkMetni(rec.ajan, rec.hukuk)) + '</b></p>' +
          (rec.kart ? '<div class="small">İlgili kart: ' + esc(rec.kart) + '</div>' : '') +
          (rec.ifade ? '<div class="small hy-wrap">İfade: "' + esc(rec.ifade) + '"</div>' : '') +
          (rec.gerekce ? '<div class="small hy-wrap">Gerekçe: ' + esc(rec.gerekce) + '</div>' : '') +
          '<div class="muted small">' + esc(rec.t) + ' · ' + esc(rec.kim) + '</div>' +
          (rec.kacirma ? '<div class="seal">Uyuşmazlık kalibrasyon için işaretlendi; ilgili kart deseni gözden geçirilmeli.</div>' : '');
      } else {
        html += '<p class="small muted">Bu içerik hukuk kuyruğunda değil (durum: ' + esc(t.durum) + ').</p>';
      }
      el.querySelector('#hy-karar').innerHTML = html + '</div>';
      return;
    }

    let secim = '';
    function formCiz() {
      const kartSec = '<option value="">Kart seçin</option>' + kartlar().map(k => '<option value="' + esc(k.id) + '"' + (gl[0] && gl[0].kart.id === k.id ? ' selected' : '') + '>' + esc(k.id + ' · ' + k.ad) + '</option>').join('');
      const ogret = '<label class="check"><input type="checkbox" id="hy-ogret" checked><span>Bu kararı ajana öğret <span class="muted small">(karar ve gerekçe ajanın öğrendiklerine eklenir)</span></span></label>';
      const hizli = flagged.concat(gl.reduce((a, g) => a.concat(g.list), [])).filter((v, i, a) => a.indexOf(v) === i).slice(0, 6);
      let f = '';
      if (secim === 'uygun') {
        f = (bayrak ? '<label class="check"><input type="checkbox" id="hy-kabul"><span>İşaretli ifadeleri ve ön tarama eşleşmelerini inceledim; bağlamında yayına engel görmüyorum.</span></label>' : '') +
          '<div class="field"><label for="hy-ger">Not (isteğe bağlı)</label><textarea id="hy-ger" style="min-height:70px"></textarea></div>' + ogret +
          '<div class="row"><button class="btn primary" id="hy-ver" type="button"' + (bayrak ? ' disabled' : '') + '>Uygun olarak onayla</button></div>';
      } else if (secim === 'duzeltilmeli') {
        f = '<div class="field"><label for="hy-if">Düzeltilecek ifade</label><input type="text" id="hy-if" autocomplete="off">' +
          (hizli.length ? '<div class="row" style="margin-top:4px">' + hizli.map(i => '<button class="btn" type="button" data-ifade="' + esc(i) + '" style="font-weight:500">' + esc(i.length > 40 ? i.slice(0, 40) + '…' : i) + '</button>').join('') + '</div>' : '') + '</div>' +
          '<div class="field"><label for="hy-kart">İlgili kural kartı</label><select class="in" id="hy-kart">' + kartSec + '</select></div>' +
          '<div class="field"><label for="hy-ger">Gerekçe</label><textarea id="hy-ger" style="min-height:80px"></textarea></div>' + ogret +
          '<div class="hy-err" id="hy-err" role="alert"></div>' +
          '<div class="row"><button class="btn warn" id="hy-ver" type="button">Düzeltmeye iade et</button></div>';
      } else if (secim === 'yayinlanamaz') {
        f = '<div class="field"><label for="hy-kart">İlgili kural kartı (isteğe bağlı)</label><select class="in" id="hy-kart">' + kartSec + '</select></div>' +
          '<div class="field"><label for="hy-ger">Gerekçe</label><textarea id="hy-ger" style="min-height:80px"></textarea></div>' + ogret +
          '<div class="hy-err" id="hy-err" role="alert"></div>' +
          '<div class="row"><button class="btn warn" id="hy-ver" type="button">Yayınlanamaz olarak iade et</button></div>';
      }
      kutu.innerHTML = '<div class="panel"><h2 class="h3">Sizin kararınız</h2><div class="hy-seg" role="group" aria-label="Karar seçimi">' +
        ['uygun', 'duzeltilmeli', 'yayinlanamaz'].map(k => '<button class="btn" type="button" data-sec="' + k + '" aria-pressed="' + (secim === k) + '">' + esc(karAd(k)) + '</button>').join('') + '</div>' +
        (secim ? '' : '<p class="note">Bir karar seçin. Kararınız hekime ya da iade durumuna hemen yansır ve denetim kaydına yazılır.</p>') + f + '</div>';
      kutu.querySelectorAll('[data-sec]').forEach(b => b.addEventListener('click', () => { secim = b.dataset.sec; formCiz(); const first = kutu.querySelector('input[type=text],textarea,#hy-kabul'); if (first) first.focus(); }));
      kutu.querySelectorAll('[data-ifade]').forEach(b => b.addEventListener('click', () => { const i = kutu.querySelector('#hy-if'); if (i) { i.value = b.dataset.ifade; i.focus(); } }));
      const kabul = kutu.querySelector('#hy-kabul');
      const ver = kutu.querySelector('#hy-ver');
      if (kabul && ver) kabul.addEventListener('change', () => { ver.disabled = !kabul.checked; });
      if (ver) ver.addEventListener('click', () => {
        const val = id2 => { const e = kutu.querySelector(id2); return e ? e.value.trim() : ''; };
        const err = kutu.querySelector('#hy-err');
        const o = { gerekce: val('#hy-ger'), ifade: val('#hy-if'), kart: val('#hy-kart'), ogret: !!(kutu.querySelector('#hy-ogret') || {}).checked };
        const izin = el.querySelector('#hy-izin');
        o.izin = !!(izin && izin.checked);
        if (secim === 'duzeltilmeli') {
          if (!o.ifade) { err.textContent = 'Düzeltilecek ifadeyi seçin ya da yazın.'; kutu.querySelector('#hy-if').focus(); return; }
          if (!o.kart) { err.textContent = 'İlgili kural kartını seçin.'; kutu.querySelector('#hy-kart').focus(); return; }
        }
        if (secim !== 'uygun' && !o.gerekce) { err.textContent = 'Gerekçe yazın; hekim ve ajan bu metni görecek.'; kutu.querySelector('#hy-ger').focus(); return; }
        kararVer(t, secim, o);
      });
    }
    formCiz();
  }
  function durumHtml(t) { return SN.durumChip(t.durum); }

  function kararVer(t, hukuk, o) {
    const x = X();
    const ajan = (t.etikSonuc && t.etikSonuc.karar) || 'uygun';
    const h = SN.hekim(t.hekimId);
    const sure = (Date.now() - (x.gelis[t.id] || Date.now())) / 3600000;
    t.durum = hukuk === 'uygun' ? 'hekimde' : 'iade';
    t.hukukKarari = { karar: hukuk, kim: SN.kisi(), t: SN.now(), ifade: o.ifade || '', kart: o.kart || '', gerekce: o.gerekce || '', izin: !!o.izin };
    const kacirma = ajan === 'uygun' && hukuk !== 'uygun';
    x.kararlar.unshift({ taslakId: t.id, baslik: t.baslik, ajan: ajan, hukuk: hukuk, t: SN.now(), kim: SN.kisi(), gerekce: o.gerekce || '', ifade: o.ifade || '', kart: o.kart || '', sure: sure, uzm: h ? h.uzmanlik : '', kacirma: kacirma });
    let ek = '';
    if (o.ogret) {
      x.ogretilenler.unshift({ tur: 'taslak', ref: t.id, baslik: t.baslik, ajan: ajan, hukuk: hukuk, kart: o.kart || '', ifade: o.ifade || '', gerekce: o.gerekce || '', t: SN.now() });
      const k = o.kart ? SN.kart(o.kart) : null;
      const yeniDesen = (o.ifade || '').toLocaleLowerCase('tr-TR');
      if (k && hukuk !== 'uygun' && yeniDesen.length >= 4 && yeniDesen.length <= 80) {
        k.desenler = arr(k.desenler);
        if (k.desenler.indexOf(yeniDesen) < 0) {
          k.desenler.push(yeniDesen);
          kartKaydet(k, 'Karardan öğrenilen desen: "' + yeniDesen + '"');
          SN.log(SN.kisi(), 'Kural kartına desen eklendi', k.id + ' · "' + yeniDesen + '"');
          ek = ' Ön tarama deseni ' + k.id + ' kartına eklendi.';
        }
      }
    }
    SN.log(SN.kisi(), 'Hukuk kararı: ' + karAd(hukuk), t.baslik + ' · ' + farkMetni(ajan, hukuk, 'hukukçu') + (o.kart ? ' · kart ' + o.kart : '') + (o.ogret ? ' · ajana öğretildi' : ''));
    SN.save();
    SN.toast(hukuk === 'uygun' ? 'Uygun bulundu; içerik hekimin onayına gönderildi.' : 'İçerik düzeltmeye iade edildi.' + ek);
    SN.render();
  }

  /* ======================================================================
     KURAL KARTLARI
     ====================================================================== */
  function kartPenceresi(id) {
    const k = SN.kart(id);
    if (!k) { SN.toast('Kart bulunamadı.'); return; }
    const box = modalBasla('<div></div>', true, 'hy-mt');

    function bas(html) {
      box.innerHTML = html;
      const hd = box.querySelector('h2');
      if (hd) { hd.tabIndex = -1; hd.focus(); }
    }
    function goster() {
      const pats = arr(k.desenler);
      bas(mhead('hy-mt', k.id + ' · ' + k.ad, seviyeChip(k.seviye) + (k.teyit ? ' ' + chip('warn', 'Teyit bekliyor') : ' ' + chip('ok', 'Dayanak teyitli'))) +
        '<div><div class="muted small">Dayanak</div><div class="small hy-wrap">' + esc(k.dayanak || '—') + '</div></div>' +
        (k.teyit ? '<div class="seal">Bu dayanağın madde numarası ve bent harfi resmî metinden henüz teyit edilmedi.</div>' : '') +
        '<div><div class="muted small">Açıklama</div><p class="small hy-wrap">' + esc(k.aciklama || '—') + '</p></div>' +
        '<div class="grid3"><div class="hy-ex bad"><b>Yasak örnek</b>' + esc(k.yasakOrnek || '—') + '</div><div class="hy-ex warn"><b>Sınırda örnek</b>' + esc(k.sinirdaOrnek || '—') + '</div><div class="hy-ex ok"><b>İzinli örnek</b>' + esc(k.izinliOrnek || '—') + '</div></div>' +
        '<div><div class="h3" style="margin-bottom:6px">Ön tarama ifadeleri <span class="muted small">(' + pats.length + ')</span></div>' +
        (pats.length ? '<div class="row">' + pats.map((p, i) => '<span class="hy-pat">' + esc(p) + '<button class="hy-x" type="button" data-del="' + i + '" aria-label="' + esc('"' + p + '" ifadesini sil') + '">×</button></span>').join('') + '</div>' : '<div class="muted small">Henüz ifade yok; ön tarama bu kartı yakalamaz.</div>') +
        '<div class="row" style="margin-top:8px"><input type="text" id="hy-yeni" placeholder="Yeni ifade" aria-label="Yeni ön tarama ifadesi" style="flex:1 1 200px;width:auto" autocomplete="off"><button class="btn" type="button" id="hy-ekle">Ekle</button></div>' +
        '<div class="hy-err" id="hy-err" role="alert"></div></div>' +
        '<div class="muted small">Kart sürümü v' + (k.surum || 1) + (k.degisti ? ' · son değişiklik ' + esc(k.degisti) : '') + (k.surumNotu ? ' · ' + esc(k.surumNotu) : '') + '</div>' +
        '<div class="row">' + (k.teyit ? '<button class="btn primary" type="button" id="hy-teyit">Dayanağı teyit ettim</button>' : '') + '<button class="btn" type="button" id="hy-duz">Düzenle</button><button class="btn ghost" data-close type="button">Kapat</button></div>');
      box.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.del);
        const p = k.desenler[i];
        k.desenler.splice(i, 1);
        kartKaydet(k, 'İfade silindi: "' + p + '"');
        SN.log(SN.kisi(), 'Kart deseni silindi', k.id + ' · "' + p + '"');
        SN.toast('İfade silindi.');
        goster(); SN.render();
      }));
      const ekle = () => {
        const inp = box.querySelector('#hy-yeni');
        const v = inp.value.trim().toLocaleLowerCase('tr-TR');
        const err = box.querySelector('#hy-err');
        if (v.length < 3) { err.textContent = 'İfade en az 3 harf olmalı.'; inp.focus(); return; }
        k.desenler = arr(k.desenler);
        if (k.desenler.indexOf(v) >= 0) { err.textContent = 'Bu ifade zaten listede.'; inp.focus(); return; }
        k.desenler.push(v);
        kartKaydet(k, 'İfade eklendi: "' + v + '"');
        SN.log(SN.kisi(), 'Kart deseni eklendi', k.id + ' · "' + v + '"');
        SN.toast('İfade eklendi.');
        goster(); SN.render();
        const n = box.querySelector('#hy-yeni'); if (n) n.focus();
      };
      box.querySelector('#hy-ekle').addEventListener('click', ekle);
      box.querySelector('#hy-yeni').addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); ekle(); } });
      const te = box.querySelector('#hy-teyit');
      if (te) te.addEventListener('click', () => {
        k.teyit = false;
        kartKaydet(k, 'Dayanak teyit edildi');
        SN.log(SN.kisi(), 'Kart dayanağı teyit edildi', k.id + ' · ' + k.ad);
        SN.toast('Dayanak teyit edildi olarak işaretlendi.');
        goster(); SN.render();
      });
      box.querySelector('#hy-duz').addEventListener('click', duzenle);
    }
    function duzenle() {
      bas(mhead('hy-mt', k.id + ' · Kartı düzenle') +
        '<div class="field"><label for="hy-ad">Ad</label><input type="text" id="hy-ad" value="' + esc(k.ad) + '"></div>' +
        '<div class="field"><label for="hy-sev">Seviye</label><select class="in" id="hy-sev"><option value="yasak"' + (k.seviye === 'yasak' ? ' selected' : '') + '>Yasak</option><option value="sinirda"' + (k.seviye === 'sinirda' ? ' selected' : '') + '>Sınırda</option></select></div>' +
        '<div class="field"><label for="hy-day">Dayanak</label><textarea id="hy-day" style="min-height:80px">' + esc(k.dayanak || '') + '</textarea></div>' +
        '<div class="field"><label for="hy-acik">Açıklama</label><textarea id="hy-acik" style="min-height:80px">' + esc(k.aciklama || '') + '</textarea></div>' +
        '<div class="field"><label for="hy-yo">Yasak örnek</label><textarea id="hy-yo" style="min-height:60px">' + esc(k.yasakOrnek || '') + '</textarea></div>' +
        '<div class="field"><label for="hy-so">Sınırda örnek</label><textarea id="hy-so" style="min-height:60px">' + esc(k.sinirdaOrnek || '') + '</textarea></div>' +
        '<div class="field"><label for="hy-io">İzinli örnek</label><textarea id="hy-io" style="min-height:60px">' + esc(k.izinliOrnek || '') + '</textarea></div>' +
        '<div class="field"><label for="hy-not">Sürüm notu</label><input type="text" id="hy-not" placeholder="Ne değişti, neden?"></div>' +
        '<div class="hy-err" id="hy-err" role="alert"></div>' +
        '<div class="row"><button class="btn primary" type="button" id="hy-kaydet">Kaydet</button><button class="btn" type="button" id="hy-vaz">Vazgeç</button></div>');
      box.querySelector('#hy-vaz').addEventListener('click', goster);
      box.querySelector('#hy-kaydet').addEventListener('click', () => {
        const v = i => box.querySelector(i).value.trim();
        if (!v('#hy-ad')) { box.querySelector('#hy-err').textContent = 'Kart adı boş olamaz.'; box.querySelector('#hy-ad').focus(); return; }
        k.ad = v('#hy-ad'); k.seviye = v('#hy-sev'); k.dayanak = v('#hy-day'); k.aciklama = v('#hy-acik');
        k.yasakOrnek = v('#hy-yo'); k.sinirdaOrnek = v('#hy-so'); k.izinliOrnek = v('#hy-io');
        const not = v('#hy-not') || 'Kart düzenlendi';
        kartKaydet(k, not);
        SN.log(SN.kisi(), 'Kural kartı düzenlendi', k.id + ' · ' + k.ad + ' · ' + not);
        SN.toast('Kart güncellendi; kural seti sürümü ' + surumYaz() + '.');
        goster(); SN.render();
      });
    }
    goster();
  }

  function yeniKartPenceresi() {
    const box = modalBasla(mhead('hy-mt', 'Yeni kural kartı') +
      '<div class="field"><label for="hy-ad">Ad</label><input type="text" id="hy-ad"></div>' +
      '<div class="field"><label for="hy-sev">Seviye</label><select class="in" id="hy-sev"><option value="yasak">Yasak</option><option value="sinirda">Sınırda</option></select></div>' +
      '<div class="field"><label for="hy-day">Dayanak</label><textarea id="hy-day" style="min-height:70px"></textarea></div>' +
      '<label class="check"><input type="checkbox" id="hy-tey" checked><span>Dayanağın madde numarası henüz teyit edilmedi</span></label>' +
      '<div class="field"><label for="hy-acik">Açıklama</label><textarea id="hy-acik" style="min-height:70px"></textarea></div>' +
      '<div class="field"><label for="hy-yo">Yasak örnek</label><textarea id="hy-yo" style="min-height:56px"></textarea></div>' +
      '<div class="field"><label for="hy-so">Sınırda örnek</label><textarea id="hy-so" style="min-height:56px"></textarea></div>' +
      '<div class="field"><label for="hy-io">İzinli örnek</label><textarea id="hy-io" style="min-height:56px"></textarea></div>' +
      '<div class="field"><label for="hy-des">Ön tarama ifadeleri</label><textarea id="hy-des" style="min-height:56px" placeholder="Virgülle ya da satır satır ayırın"></textarea></div>' +
      '<div class="hy-err" id="hy-err" role="alert"></div>' +
      '<div class="row"><button class="btn primary" type="button" id="hy-kaydet">Kartı ekle</button><button class="btn" data-close type="button">Vazgeç</button></div>', true, 'hy-mt');
    box.querySelector('#hy-kaydet').addEventListener('click', () => {
      const v = i => box.querySelector(i).value.trim();
      const err = box.querySelector('#hy-err');
      if (!v('#hy-ad')) { err.textContent = 'Kart adı gerekli.'; box.querySelector('#hy-ad').focus(); return; }
      if (!v('#hy-acik')) { err.textContent = 'Açıklama gerekli; hekim ve ajan bu kartı buna göre okur.'; box.querySelector('#hy-acik').focus(); return; }
      let max = 0;
      kartlar().forEach(k => { const m = /(\d+)$/.exec(k.id || ''); if (m) max = Math.max(max, Number(m[1])); });
      const desen = v('#hy-des').split(/[,\n]/).map(s => s.trim().toLocaleLowerCase('tr-TR')).filter((s, i, a) => s.length >= 3 && a.indexOf(s) === i);
      const k = { id: 'K-' + pad(max + 1), ad: v('#hy-ad'), seviye: v('#hy-sev'), dayanak: v('#hy-day'), teyit: box.querySelector('#hy-tey').checked, aciklama: v('#hy-acik'), yasakOrnek: v('#hy-yo'), sinirdaOrnek: v('#hy-so'), izinliOrnek: v('#hy-io'), desenler: desen, surum: 1 };
      kartlar().push(k);
      kartKaydet(k, 'Yeni kart eklendi');
      k.surum = 1;
      SN.log(SN.kisi(), 'Yeni kural kartı eklendi', k.id + ' · ' + k.ad);
      SN.closeModal();
      SN.toast(k.id + ' eklendi; kural seti sürümü ' + surumYaz() + '.');
      SN.render();
    });
  }

  function kurallarGoster(el) {
    const ks = kartlar();
    const x = X();
    const teyit = ks.filter(k => k.teyit).length;
    el.innerHTML = '<div class="vhead"><div><h1 class="h1">Kural kartları</h1><div class="sub">Etik ajanın baktığı ölçütler; her değişiklik yeni bir sürüm olur.</div></div><button class="btn primary" type="button" id="hy-yeni">Yeni kart</button></div>' +
      '<div class="panel blue"><div class="row between"><div><b>Kural seti sürümü ' + esc(surumYaz()) + '</b><div class="small muted">Son değişiklik: ' + esc(x.surum.t) + ' · ' + esc(x.surum.kim) + ' · ' + esc(x.surum.not) + '</div></div>' +
      '<div class="row">' + chip('info', ks.length + ' kart') + (teyit ? chip('warn', teyit + ' dayanak teyit bekliyor') : chip('ok', 'Tüm dayanaklar teyitli')) + '</div></div></div>' +
      (ks.length ? '<div class="grid3">' + ks.map(k =>
        '<button class="hy-kart" type="button" data-kart="' + esc(k.id) + '"><div class="row between"><span class="muted small">' + esc(k.id) + '</span><span class="row" style="gap:4px">' + seviyeChip(k.seviye) + (k.teyit ? chip('warn', 'Teyit bekliyor') : '') + '</span></div>' +
        '<b class="h3 hy-wrap">' + esc(k.ad) + '</b><div class="small muted hy-clamp hy-wrap">' + esc(k.dayanak || '') + '</div>' +
        '<div class="note">' + arr(k.desenler).length + ' ön tarama ifadesi · v' + (k.surum || 1) + '</div></button>').join('') + '</div>' : '<div class="empty">Henüz kural kartı yok. "Yeni kart" ile ilkini ekleyin.</div>') +
      '<div class="panel"><h2 class="h2">Riskler</h2><p class="muted small">Yazılımın hangi riski nasıl karşıladığı; hukukçu incelemesi için.</p>' +
      (arr(SN.D.hukuk && SN.D.hukuk.riskler).length ? SN.D.hukuk.riskler.map(r => '<details><summary>' + esc(r.baslik) + '</summary><div class="small hy-wrap" style="padding:6px 0 8px"><p>' + esc(r.aciklama) + '</p><p style="margin-top:6px"><b>Yazılımdaki önlem:</b> ' + esc(r.onlem) + '</p></div></details>').join('') : '<div class="empty">Kayıtlı risk yok.</div>') + '</div>';
    el.querySelector('#hy-yeni').addEventListener('click', yeniKartPenceresi);
    el.querySelectorAll('[data-kart]').forEach(b => b.addEventListener('click', () => kartPenceresi(b.dataset.kart)));
  }

  /* ======================================================================
     SENARYOLAR VE TEST
     ====================================================================== */
  const ZAYIF = ['sonrası', 'öncesi', 'yorumlar', 'hastam', 'yaşındaki', 'hanım'];
  const AGIR = ['K-12', 'K-10'];
  function ogretildi(s) { return X().ogretilenler.some(o => o.tur === 'senaryo' && o.ref === s.id); }

  /* Ajanın yakaladığı kartlar: işaretli ifadeler varsa yalnız onların içindeki, yoksa uzun desen eşleşmeleri. Deterministik. */
  function yakalanan(s) {
    const low = String(s.metin || '').toLocaleLowerCase('tr-TR');
    const aralik = [];
    arr(s.isaretliIfadeler).filter(Boolean).forEach(p => {
      const pl = String(p).toLocaleLowerCase('tr-TR');
      const i = low.indexOf(pl);
      if (i >= 0) aralik.push([i, pl.length]);
    });
    const out = {};
    kartlar().forEach(k => arr(k.desenler).forEach(d => {
      const dd = String(d).toLocaleLowerCase('tr-TR');
      if (dd.length < 4 || ZAYIF.indexOf(dd) >= 0) return;
      let i = low.indexOf(dd);
      while (i >= 0) {
        const icinde = aralik.length ? aralik.some(r => i >= r[0] && i + dd.length <= r[0] + r[1]) : dd.length >= 6;
        if (icinde) { (out[k.id] = out[k.id] || []).push(dd); break; }
        i = low.indexOf(dd, i + 1);
      }
    }));
    return out;
  }
  function ajanKarari(s) {
    if (ogretildi(s)) return { karar: s.beklenenKarar, kartlar: arr(s.ihlaller) };
    const y = yakalanan(s);
    const ids = Object.keys(y);
    const ks = ids.map(i => SN.kart(i)).filter(Boolean);
    let karar = 'duzeltilmeli';
    if (!ids.length) karar = 'uygun';
    else if (ids.some(i => AGIR.indexOf(i) >= 0) || ks.length >= 4) karar = 'yayinlanamaz';
    else if (ks.length === 1 && ks[0].teyit) karar = 'uygun';
    return { karar: karar, kartlar: ids };
  }
  function satirDurumu(beklenen, ajan) {
    if (ajan === beklenen) return 'dogru';
    if (ajan === 'uygun') return 'kacirma';
    if (beklenen === 'uygun') return 'gereksiz';
    return 'fark';
  }
  const DURUM_CHIP = {
    dogru: chip('ok', 'Eşleşti'),
    kacirma: chip('bad', 'Kaçırıldı'),
    gereksiz: chip('warn', 'Gereksiz uyarı'),
    fark: chip('info', 'Derece farkı')
  };
  function ozetle(satirlar) {
    const n = satirlar.length;
    const dogru = satirlar.filter(r => r.durum === 'dogru').length;
    return {
      toplam: n, dogru: dogru,
      dogruluk: n ? Math.round(dogru / n * 100) : 0,
      kacirilan: satirlar.filter(r => r.durum === 'kacirma').length,
      gereksiz: satirlar.filter(r => r.durum === 'gereksiz').length
    };
  }

  function senaryoPenceresi(id) {
    const s = senaryolar().find(a => a.id === id);
    if (!s) { SN.toast('Senaryo bulunamadı.'); return; }
    const sat = S().test && arr(S().test.satirlar).find(r => r.id === s.id);
    const kacti = sat && sat.durum === 'kacirma' && !ogretildi(s);
    const box = modalBasla(mhead('hy-mt', s.id + ' · ' + s.baslik, esc(s.kanal || '')) +
      '<div class="row"><span class="muted small">Beklenen karar</span>' + karChip(s.beklenenKarar) + arr(s.ihlaller).map(i => '<button class="btn" type="button" data-kart="' + esc(i) + '" style="min-height:32px;padding:2px 10px">' + esc(i + (SN.kart(i) ? ' · ' + SN.kart(i).ad : '')) + '</button>').join('') + '</div>' +
      '<div><div class="h3" style="margin-bottom:4px">Metin</div><div class="prose hy-wrap">' + SN.mark(s.metin, s.isaretliIfadeler, 'bad') + '</div></div>' +
      (s.gerekce ? '<div><div class="h3" style="margin-bottom:4px">Gerekçe</div><p class="small hy-wrap">' + esc(s.gerekce) + '</p></div>' : '') +
      (s.duzeltilmisMetin ? '<div><div class="h3" style="margin-bottom:4px">Düzeltilmiş metin <span class="muted small">(silinen kırmızı, eklenen yeşil)</span></div><div class="prose hy-wrap">' + SN.diff(s.metin, s.duzeltilmisMetin) + '</div></div>' : '') +
      '<div class="hy-ctl"><div class="field"><label for="hy-bek">Beklenen kararı değiştir</label><select class="in" id="hy-bek">' + Object.keys(KARAR).map(k => '<option value="' + k + '"' + (s.beklenenKarar === k ? ' selected' : '') + '>' + esc(KARAR[k].ad) + '</option>').join('') + '</select></div><button class="btn" type="button" id="hy-bkaydet">Kaydet</button></div>' +
      (kacti ? '<div class="seal">Ajan bu senaryoda ihlali kaçırdı. Öğretirseniz test yeniden çalıştırılınca doğru çıkar.</div><div class="row"><button class="btn primary" type="button" id="hy-ogret">Ajana öğret</button></div>' : '') +
      '<div class="row"><button class="btn ghost" data-close type="button">Kapat</button></div>', true, 'hy-mt');
    box.querySelectorAll('[data-kart]').forEach(b => b.addEventListener('click', () => kartPenceresi(b.dataset.kart)));
    box.querySelector('#hy-bkaydet').addEventListener('click', () => {
      const v = box.querySelector('#hy-bek').value;
      if (v === s.beklenenKarar) { SN.closeModal(); return; }
      const eski = s.beklenenKarar;
      s.beklenenKarar = v;
      SN.log(SN.kisi(), 'Senaryo beklenen kararı değişti', s.id + ' · ' + karAd(eski) + ' → ' + karAd(v));
      SN.save();
      SN.closeModal();
      SN.toast('Beklenen karar güncellendi. Sonuçlar için testi yeniden çalıştırın.');
      SN.render();
    });
    const og = box.querySelector('#hy-ogret');
    if (og) og.addEventListener('click', () => { SN.closeModal(); senaryoOgret(s.id); });
  }
  function senaryoOgret(id) {
    const s = senaryolar().find(a => a.id === id);
    if (!s || ogretildi(s)) return;
    const sat = S().test && arr(S().test.satirlar).find(r => r.id === id);
    X().ogretilenler.unshift({ tur: 'senaryo', ref: s.id, baslik: s.id + ' · ' + s.baslik, ajan: sat ? sat.ajan : 'uygun', hukuk: s.beklenenKarar, kart: arr(s.ihlaller)[0] || '', ifade: arr(s.isaretliIfadeler)[0] || '', gerekce: s.gerekce || '', t: SN.now() });
    SN.log(SN.kisi(), 'Ajana senaryo öğretildi', s.id + ' · ' + s.baslik);
    SN.save();
    SN.toast('Ajan bu senaryoyu öğrendi. Testi yeniden çalıştırın.');
    SN.render();
  }

  function yeniSenaryoPenceresi() {
    const ks = kartlar();
    const box = modalBasla(mhead('hy-mt', 'Yeni senaryo') +
      '<div class="field"><label for="hy-b">Başlık</label><input type="text" id="hy-b" placeholder="Konu · uzmanlık"></div>' +
      '<div class="field"><label for="hy-m">Metin</label><textarea id="hy-m" style="min-height:130px"></textarea></div>' +
      '<div class="field"><label for="hy-k">Beklenen karar</label><select class="in" id="hy-k">' + Object.keys(KARAR).map(k => '<option value="' + k + '">' + esc(KARAR[k].ad) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="hy-i">İşaretli ifadeler (satır satır, isteğe bağlı)</label><textarea id="hy-i" style="min-height:60px"></textarea></div>' +
      '<fieldset style="border:0;padding:0;margin:0"><legend class="h3" style="margin-bottom:6px">İhlal edilen kartlar</legend><div class="hy-opts">' +
      (ks.length ? ks.map(k => '<label class="check"><input type="checkbox" name="hy-ih" value="' + esc(k.id) + '"><span class="small">' + esc(k.id + ' · ' + k.ad) + '</span></label>').join('') : '<span class="muted small">Kural kartı yok.</span>') + '</div></fieldset>' +
      '<div class="hy-err" id="hy-err" role="alert"></div>' +
      '<div class="row"><button class="btn primary" type="button" id="hy-ekle">Senaryoyu ekle</button><button class="btn" data-close type="button">Vazgeç</button></div>', true, 'hy-mt');
    box.querySelector('#hy-ekle').addEventListener('click', () => {
      const b = box.querySelector('#hy-b').value.trim();
      const m = box.querySelector('#hy-m').value.trim();
      const err = box.querySelector('#hy-err');
      if (!b) { err.textContent = 'Başlık gerekli.'; box.querySelector('#hy-b').focus(); return; }
      if (!m) { err.textContent = 'Senaryo metni gerekli.'; box.querySelector('#hy-m').focus(); return; }
      const beklenen = box.querySelector('#hy-k').value;
      const ih = Array.prototype.map.call(box.querySelectorAll('input[name=hy-ih]:checked'), c => c.value);
      if (beklenen !== 'uygun' && !ih.length) { err.textContent = 'Beklenen karar "uygun" değilse en az bir ihlal kartı seçin.'; return; }
      let max = 0;
      senaryolar().forEach(a => { const mm = /(\d+)$/.exec(a.id || ''); if (mm) max = Math.max(max, Number(mm[1])); });
      const isar = box.querySelector('#hy-i').value.split('\n').map(a => a.trim()).filter(Boolean);
      const s = { id: 'S-' + pad(max + 1), baslik: b, kanal: 'LinkedIn', metin: m, beklenenKarar: beklenen, ihlaller: beklenen === 'uygun' ? [] : ih, isaretliIfadeler: isar, gerekce: '', duzeltilmisMetin: '' };
      senaryolar().push(s);
      SN.log(SN.kisi(), 'Yeni senaryo eklendi', s.id + ' · ' + s.baslik + ' · beklenen ' + karAdKucuk(beklenen));
      SN.save();
      SN.closeModal();
      SN.toast(s.id + ' eklendi.');
      SN.render();
    });
  }

  let runToken = 0;

  function senaryolarGoster(el) {
    const tok = ++runToken;
    const alive = () => tok === runToken && el.isConnected;
    const ss = senaryolar();
    const x = X();
    let kosuyor = false;
    let canli = null; /* {i, rows} çalışırken */

    function tabloSatirlari() {
      const kayit = {};
      const test = S().test;
      if (test) arr(test.satirlar).forEach(r => { kayit[r.id] = r; });
      return ss.map((s, i) => {
        let ajanH = '<span class="muted">—</span>', sonuc = '<span class="muted small">Test bekliyor</span>';
        if (canli) {
          const r = canli.rows[s.id];
          if (r) { ajanH = karChip(r.ajan); sonuc = DURUM_CHIP[r.durum]; }
          else if (i === canli.i) { ajanH = '<span class="row" style="gap:6px"><span class="spin"></span><span class="small">Denetleniyor</span></span>'; sonuc = '<span class="muted small">…</span>'; }
          else { sonuc = '<span class="muted small">Sırada</span>'; }
        } else if (kayit[s.id]) {
          const r = kayit[s.id];
          ajanH = karChip(r.ajan) + ((r.kartlar || []).length ? '<div class="note">' + esc((r.kartlar || []).join(', ')) + '</div>' : '<div class="note">Kart tetiklenmedi</div>');
          sonuc = DURUM_CHIP[r.durum] + (r.durum === 'kacirma' && !ogretildi(s) ? '<div style="margin-top:4px"><button class="btn" type="button" data-ogret="' + esc(s.id) + '" style="min-height:32px;padding:2px 10px">Ajana öğret</button></div>' : '') + (r.durum === 'kacirma' && ogretildi(s) ? '<div class="note">Öğretildi; yeniden test edin</div>' : '');
        }
        return '<tr><td data-l="Senaryo"><button class="btn ghost" type="button" data-sen="' + esc(s.id) + '"' + (kosuyor ? ' disabled' : '') + ' style="padding:0;text-align:left;font-weight:600;color:var(--blueInk);min-height:32px">' + esc(s.id + ' · ' + s.baslik) + '</button>' +
          (arr(s.ihlaller).length ? '<div class="note">' + esc(arr(s.ihlaller).join(', ')) + '</div>' : '') + '</td>' +
          '<td data-l="Beklenen">' + karChip(s.beklenenKarar) + '</td><td data-l="Ajan">' + ajanH + '</td><td data-l="Sonuç">' + sonuc + '</td></tr>';
      }).join('');
    }
    function ozetHtml() {
      const t = S().test;
      if (!t) return '<div class="empty">Test henüz çalıştırılmadı. "Testi çalıştır" ile etik ajanı ' + ss.length + ' senaryo üzerinde sınayın.</div>';
      const o = t.ozet || ozetle(arr(t.satirlar));
      return '<div class="hy-kpis"><div class="panel"><span class="muted small">Doğruluk</span><span class="hy-big">%' + o.dogruluk + '</span><span class="note">' + o.dogru + ' / ' + o.toplam + ' senaryoda beklenenle aynı</span></div>' +
        '<div class="panel" style="border-color:' + (o.kacirilan ? 'var(--red)' : 'var(--line)') + '"><span class="muted small"><b>Kaçırılan ihlal</b> · en önemli ölçü</span><span class="hy-big ' + (o.kacirilan ? 'bad' : 'ok') + '">' + o.kacirilan + '</span><span class="note">İhlal var, ajan "uygun" dedi</span></div>' +
        '<div class="panel"><span class="muted small">Gereksiz uyarı</span><span class="hy-big">' + o.gereksiz + '</span><span class="note">Temiz içeriğe uyarı verildi</span></div></div>' +
        '<p class="note">Son çalıştırma: ' + esc(t.t) + ' · kural seti ' + esc(t.surum || surumYaz()) + '. Kaçırma sıfır olmadan ajana devir düşünülmez.</p>';
    }
    function gecmisHtml() {
      const g = x.testGecmisi;
      if (!g.length) return '<div class="empty">Henüz test çalıştırılmadı. Her çalıştırma burada tarihi ve özetiyle saklanır.</div>';
      return '<div class="list">' + g.slice(0, 10).map(a => '<div class="it"><div class="grow"><b>' + esc(a.t) + '</b><div class="muted small">Kural seti ' + esc(a.surum || '') + ' · ' + a.toplam + ' senaryo</div></div><div class="row" style="justify-content:flex-end">' + chip('info', 'Doğruluk %' + a.dogruluk) + chip(a.kacirilan ? 'bad' : 'ok', a.kacirilan + ' kaçırma') + chip('', a.gereksiz + ' gereksiz') + '</div></div>').join('') + '</div>';
    }

    el.innerHTML = '<div class="vhead"><div><h1 class="h1">Senaryolar ve test</h1><div class="sub">Ajanı bilinen vakalar üzerinde sınayın; kaçırılan her ihlal bir kural boşluğudur.</div></div>' +
      '<div class="row"><button class="btn" type="button" id="hy-yeni">Yeni senaryo</button><button class="btn primary" type="button" id="hy-calistir"' + (ss.length ? '' : ' disabled') + '>Testi çalıştır</button></div></div>' +
      '<div id="hy-durum" class="panel" hidden role="status" aria-live="polite"></div>' +
      '<div id="hy-ozet" class="hy-col">' + ozetHtml() + '</div>' +
      '<div class="panel"><h2 class="h3">Senaryolar <span class="muted small">(' + ss.length + ')</span></h2>' +
      (ss.length ? '<div class="tablewrap"><table class="stack"><thead><tr><th>Senaryo</th><th>Beklenen</th><th>Ajan</th><th>Sonuç</th></tr></thead><tbody id="hy-tb">' + tabloSatirlari() + '</tbody></table></div>' : '<div class="empty">Senaryo yok. "Yeni senaryo" ile ekleyin.</div>') + '</div>' +
      '<div class="panel"><h2 class="h3">Test geçmişi</h2>' + gecmisHtml() + '</div>';

    const tb = el.querySelector('#hy-tb');
    const btnRun = el.querySelector('#hy-calistir');
    const durum = el.querySelector('#hy-durum');
    function ciz() { if (tb) tb.innerHTML = tabloSatirlari(); }
    el.addEventListener('click', ev => {
      const a = ev.target.closest('[data-sen]');
      if (a && !kosuyor) { senaryoPenceresi(a.dataset.sen); return; }
      const o = ev.target.closest('[data-ogret]');
      if (o && !kosuyor) senaryoOgret(o.dataset.ogret);
    });
    el.querySelector('#hy-yeni').addEventListener('click', () => { if (!kosuyor) yeniSenaryoPenceresi(); });

    btnRun.addEventListener('click', async () => {
      if (kosuyor || !ss.length) return;
      kosuyor = true;
      btnRun.disabled = true;
      el.querySelector('#hy-yeni').disabled = true;
      canli = { i: 0, rows: {} };
      durum.hidden = false;
      el.querySelector('#hy-ozet').innerHTML = '';
      const liste = ss.slice();
      const satirlar = [];
      for (let i = 0; i < liste.length; i++) {
        if (!alive()) return;
        canli.i = i;
        durum.innerHTML = '<div class="row between"><b class="small">Etik ajan denetliyor: ' + (i + 1) + ' / ' + liste.length + '</b><span class="muted small">' + esc(liste[i].id + ' · ' + liste[i].baslik) + '</span></div>' + SN.bar(i / liste.length * 100);
        ciz();
        await SN.wait(600);
        if (!alive()) return;
        const s = liste[i];
        const a = ajanKarari(s);
        const r = { id: s.id, baslik: s.baslik, beklenen: s.beklenenKarar, ajan: a.karar, kartlar: a.kartlar, durum: satirDurumu(s.beklenenKarar, a.karar) };
        satirlar.push(r);
        canli.rows[s.id] = r;
        ciz();
      }
      if (!alive()) return;
      const ozet = ozetle(satirlar);
      S().test = { t: SN.now(), tarih: SN.today(), surum: surumYaz(), ozet: ozet, satirlar: satirlar };
      x.testGecmisi.unshift({ t: SN.now(), surum: surumYaz(), toplam: ozet.toplam, dogruluk: ozet.dogruluk, kacirilan: ozet.kacirilan, gereksiz: ozet.gereksiz });
      SN.log(SN.kisi(), 'Ajan testi çalıştırıldı', ozet.toplam + ' senaryo · doğruluk %' + ozet.dogruluk + ' · ' + ozet.kacirilan + ' kaçırılan ihlal · ' + ozet.gereksiz + ' gereksiz uyarı');
      SN.save();
      kosuyor = false;
      canli = null;
      SN.toast('Test tamamlandı: ' + ozet.kacirilan + ' kaçırılan ihlal, doğruluk %' + ozet.dogruluk + '.');
      SN.render();
    });
  }

  /* ======================================================================
     PİLOT ÖZETİ (yönetici)
     ====================================================================== */
  function Y() {
    const s = S();
    const y = s.x_yonetim = s.x_yonetim || {};
    if (!Array.isArray(y.kullanicilar)) {
      y.kullanicilar = [];
      SN.ROLES.filter(r => r.id !== 'hekim').forEach(r => y.kullanicilar.push({ id: 'u-' + r.id, ad: r.kisi, rol: r.id, alt: r.alt, durum: 'aktif', iki: true }));
    }
    arr(s.hekimler).forEach((h, i) => {
      if (!y.kullanicilar.some(u => u.id === 'hk-' + h.id)) y.kullanicilar.push({ id: 'hk-' + h.id, ad: h.ad, rol: 'hekim', alt: (h.uzmanlik || '') + (h.kurum ? ' · ' + h.kurum : ''), durum: 'aktif', iki: i < 2 });
    });
    return y;
  }
  const rolAd = id => { const r = SN.ROLES.find(a => a.id === id); return r ? r.ad : id; };

  function hekimAsama(h) {
    const s = S();
    const bek = arr(s.taslaklar).filter(t => t.durum === 'hukukta').length;
    const hk = arr(s.taslaklar).filter(t => t.durum === 'hekimde').length;
    const ik = arr(s.taslaklar).filter(t => t.durum === 'iade').length;
    if (h.id === s.hekimId) {
      const a = s.akis || {};
      const toplamSohbet = arr(SN.D.tanima && SN.D.tanima.sohbet).length;
      let asama = 'İçerik üretimi';
      if (!a.profil) asama = 'Profil bilgileri';
      else if (!a.tarama) asama = 'Başlangıç taraması';
      else if (!a.md) asama = 'Tanıtım dosyası';
      else if (toplamSohbet && (a.sohbet || 0) < toplamSohbet) asama = 'Tanıma sohbeti';
      else if (!a.ikiz) asama = 'Dijital ikiz onayı';
      const isler = [];
      if (bek) isler.push(bek + ' içerik hukuk onayında');
      if (hk) isler.push(hk + ' içerik hekim onayında');
      if (ik) isler.push(ik + ' içerik düzeltmede');
      if (!isler.length) isler.push(asama === 'İçerik üretimi' ? 'Bekleyen iş yok' : 'Hekimin adımı bekleniyor');
      return { asama: asama, is: isler.join(' · ') };
    }
    const olc = arr(h.olcumler).length > 0;
    return { asama: olc ? 'Başlangıç ölçümü tamamlandı' : 'Başlangıç ölçümü', is: olc ? 'Tanıtım dosyası bekleniyor' : 'Ölçüm girişi bekleniyor' };
  }

  function yonetimGoster(el) {
    const s = S();
    const x = X();
    const y = Y();
    const hk = arr(s.hekimler);
    const tl = arr(s.taslaklar);
    const olcOk = hk.filter(h => h.id === s.hekimId ? !!(s.akis && s.akis.tarama) || arr(h.olcumler).length > 0 : arr(h.olcumler).length > 0).length;
    const onayl = tl.filter(t => t.durum === 'onaylandi' || t.durum === 'yayinlandi').length;
    const yayin = tl.filter(t => t.durum === 'yayinlandi').length;
    const sureler = x.kararlar.map(k => k.sure).filter(v => typeof v === 'number' && !isNaN(v));
    const ort = sureler.length ? sureler.reduce((a, b) => a + b, 0) / sureler.length : null;
    const u = uyum();
    const teyit = kartlar().filter(k => k.teyit).length;
    const test = s.test;
    const aktif = y.kullanicilar.filter(a => a.durum === 'aktif');
    const iki = aktif.filter(a => a.iki).length;
    const ikiOran = aktif.length ? Math.round(iki / aktif.length * 100) : 0;
    const eksikIki = aktif.filter(a => !a.iki).map(a => a.ad);

    const kpi = (l, v, n) => '<div class="panel"><span class="muted small">' + esc(l) + '</span><span class="kpi">' + v + '</span><span class="note">' + esc(n || '') + '</span></div>';
    const kpiler = '<div class="hy-kpis">' +
      kpi('Pilot hekim', SN.num(hk.length), 'davet edilen hekim') +
      kpi('Başlangıç ölçümü', olcOk + ' / ' + hk.length, 'tamamlanan') +
      kpi('Üretilen içerik', SN.num(tl.length), 'taslak, tüm durumlar') +
      kpi('Onaylanan', SN.num(onayl), 'hekim onayı verilmiş') +
      kpi('Yayınlanan', SN.num(yayin), 'LinkedIn') +
      kpi('Ort. onay süresi', ort == null ? '—' : esc(sureYaz(ort)), 'hukuk kararına kadar') + '</div>';

    const tablo = '<div class="panel"><h2 class="h3">Hekim ilerlemesi</h2>' + (hk.length ? '<div class="tablewrap"><table class="stack"><thead><tr><th>Hekim</th><th>Aşama</th><th>Skor</th><th>Bekleyen iş</th></tr></thead><tbody>' +
      hk.map(h => { const a = hekimAsama(h); return '<tr><td data-l="Hekim"><b>' + esc(h.ad) + '</b><div class="note">' + esc(h.uzmanlik || '') + '</div></td><td data-l="Aşama">' + esc(a.asama) + '</td><td data-l="Skor">' + (h.skor != null ? esc(String(h.skor)) + ' <span class="muted small">± ' + esc(String(h.aralik || 0)) + '</span>' : '—') + '</td><td data-l="Bekleyen iş" class="hy-wrap">' + esc(a.is) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<div class="empty">Henüz pilot hekim yok. Kullanıcılar bölümünden davet edin.</div>') + '</div>';

    const guvence = '<div class="panel"><h2 class="h3">Etik güvence</h2><div class="list">' +
      '<div class="it"><div class="grow"><b>Son test doğruluğu</b><div class="muted small">' + (test ? esc(test.t) + ' · ' + test.ozet.toplam + ' senaryo' : 'Test henüz çalıştırılmadı') + '</div></div>' + (test ? '<b>%' + test.ozet.dogruluk + '</b>' : chip('', 'Yok')) + '</div>' +
      '<div class="it"><div class="grow"><b>Kaçırılan ihlal (testte)</b><div class="muted small">Sıfır olmalı</div></div>' + (test ? '<b style="color:' + (test.ozet.kacirilan ? 'var(--red)' : 'var(--green)') + '">' + test.ozet.kacirilan + '</b>' : chip('', 'Yok')) + '</div>' +
      '<div class="it"><div class="grow"><b>Ajan ve hukukçu uyuşması</b><div class="muted small">' + u.n + ' gerçek içerik kararı</div></div><b>' + (u.oran == null ? '—' : '%' + u.oran) + '</b></div>' +
      '<div class="it"><div class="grow"><b>Teyit bekleyen kart</b><div class="muted small">Dayanağı resmî metinden doğrulanacak</div></div>' + chip(teyit ? 'warn' : 'ok', String(teyit)) + '</div>' +
      '</div><p class="note">Pilotta her içerik hukukçudan geçer; ajana devir yok.</p></div>';

    const kul = '<div class="panel"><div class="row between"><h2 class="h2">Kullanıcılar ve roller</h2><button class="btn primary" type="button" id="hy-davet">Kullanıcı davet et</button></div>' +
      '<div class="tablewrap"><table class="stack"><thead><tr><th>Kişi</th><th>Rol</th><th>Durum</th><th>İki adım</th><th>Erişim</th></tr></thead><tbody>' +
      y.kullanicilar.map(k => {
        const ben = k.ad === SN.kisi();
        const durumChip = k.durum === 'aktif' ? chip('ok', 'Aktif') : (k.durum === 'askida' ? chip('bad', 'Askıda') : chip('info', 'Davet gönderildi'));
        return '<tr><td data-l="Kişi"><b>' + esc(k.ad) + '</b><div class="note">' + esc(k.alt || '') + (k.eposta ? ' · ' + esc(k.eposta) : '') + '</div></td>' +
          '<td data-l="Rol"><select class="in" data-rol="' + esc(k.id) + '" aria-label="' + esc(k.ad + ' rolü') + '"' + (ben ? ' disabled title="Kendi rolünüzü değiştiremezsiniz"' : '') + '>' + SN.ROLES.map(r => '<option value="' + r.id + '"' + (k.rol === r.id ? ' selected' : '') + '>' + esc(r.ad) + '</option>').join('') + '</select></td>' +
          '<td data-l="Durum">' + durumChip + '</td><td data-l="İki adım">' + (k.durum === 'aktif' ? (k.iki ? chip('ok', 'Açık') : chip('warn', 'Kapalı')) : '<span class="muted">—</span>') + '</td>' +
          '<td data-l="Erişim">' + (ben ? '<span class="muted small">Siz</span>' : '<button class="btn ' + (k.durum === 'askida' ? '' : 'warn') + '" type="button" data-ask="' + esc(k.id) + '">' + (k.durum === 'askida' ? 'Erişimi aç' : 'Erişimi askıya al') + '</button>') + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';

    const simdi = new Date();
    const yedek = new Date(simdi.getFullYear(), simdi.getMonth(), simdi.getDate(), 3, 0);
    if (yedek > simdi) yedek.setDate(yedek.getDate() - 1);
    const gun = yedek.getDate() === simdi.getDate() ? 'bugün' : 'dün';
    const sistem = '<div class="panel"><h2 class="h3">Sistem durumu</h2><div class="list">' +
      '<div class="it"><span class="dot ok"></span><div class="grow"><b>Sunucu</b><div class="muted small">Çalışıyor · son kontrol ' + pad(simdi.getHours()) + ':' + pad(simdi.getMinutes()) + '</div></div></div>' +
      '<div class="it"><span class="dot ok"></span><div class="grow"><b>Yedek</b><div class="muted small">Son yedek ' + gun + ' 03:00 · günlük, başarılı</div></div></div>' +
      '<div class="it"><span class="dot ' + (ikiOran === 100 ? 'ok' : 'warn') + '"></span><div class="grow"><b>İki adımlı doğrulama</b><div class="muted small">%' + ikiOran + ' · ' + iki + ' / ' + aktif.length + ' aktif kullanıcı' + (eksikIki.length ? ' · eksik: ' + esc(eksikIki.join(', ')) : '') + '</div></div></div>' +
      '<div class="it"><span class="dot ok"></span><div class="grow"><b>Denetim kaydı</b><div class="muted small">Yazım açık · yalnız ekleme</div></div></div></div></div>';
    const masraf = '<div class="panel"><h2 class="h3">Pilot aşaması masrafı</h2><div class="seal">Bu aşamada ücretli yapay zekâ API\'si kullanılmıyor.</div>' +
      '<dl class="dl"><dt>Sunucu</dt><dd>~30 $ / ay</dd><dt>Yedek</dt><dd>300–600 TL / ay</dd><dt>Alan adı</dt><dd>~10–20 $ / ay</dd></dl><p class="note">Tutarlar yaklaşıktır; kur ve kullanıma göre değişir.</p></div>';

    el.innerHTML = '<div class="vhead"><div><h1 class="h1">Pilot özeti</h1><div class="sub">Pilotun bugünkü durumu; sayılar canlı kayıtlardan hesaplanır.</div></div></div>' +
      kpiler + '<div class="split">' + tablo + guvence + '</div>' + kul + '<div class="grid2">' + sistem + masraf + '</div>';

    el.querySelector('#hy-davet').addEventListener('click', davetPenceresi);
    el.querySelectorAll('select[data-rol]').forEach(sel => {
      const kid = sel.dataset.rol;
      const k = y.kullanicilar.find(a => a.id === kid);
      sel.addEventListener('change', () => {
        const yeni = sel.value;
        if (!k || yeni === k.rol) return;
        sel.value = k.rol;
        onayPenceresi('Rol değişikliği', '<b>' + esc(k.ad) + '</b> kişisinin rolü <b>' + esc(rolAd(k.rol)) + '</b> yerine <b>' + esc(rolAd(yeni)) + '</b> olacak. Kişinin görebildiği ekranlar hemen değişir.', 'Rolü değiştir', () => {
          const eski = k.rol;
          k.rol = yeni;
          SN.log(SN.kisi(), 'Kullanıcı rolü değiştirildi', k.ad + ' · ' + rolAd(eski) + ' → ' + rolAd(yeni));
          SN.save();
          SN.toast('Rol güncellendi: ' + k.ad + '.');
          SN.render();
        });
      });
    });
    el.querySelectorAll('[data-ask]').forEach(b => b.addEventListener('click', () => {
      const k = y.kullanicilar.find(a => a.id === b.dataset.ask);
      if (!k) return;
      const aciliyor = k.durum === 'askida';
      onayPenceresi(aciliyor ? 'Erişimi aç' : 'Erişimi askıya al',
        aciliyor ? '<b>' + esc(k.ad) + '</b> yeniden oturum açabilecek.' : '<b>' + esc(k.ad) + '</b> oturum açamayacak; açık oturumları kapanacak. Verileri ve kayıtları silinmez.',
        aciliyor ? 'Erişimi aç' : 'Askıya al', () => {
          k.durum = aciliyor ? 'aktif' : 'askida';
          SN.log(SN.kisi(), aciliyor ? 'Kullanıcı erişimi açıldı' : 'Kullanıcı erişimi askıya alındı', k.ad + ' · ' + rolAd(k.rol));
          SN.save();
          SN.toast(aciliyor ? 'Erişim açıldı.' : 'Erişim askıya alındı.');
          SN.render();
        }, aciliyor ? 'primary' : 'warn');
    }));
  }

  function davetPenceresi() {
    const box = modalBasla(mhead('hy-mt', 'Kullanıcı davet et') +
      '<div class="field"><label for="hy-ad">Ad soyad</label><input type="text" id="hy-ad" autocomplete="off"></div>' +
      '<div class="field"><label for="hy-ep">E-posta</label><input type="text" id="hy-ep" inputmode="email" autocomplete="off"></div>' +
      '<div class="field"><label for="hy-rl">Rol</label><select class="in" id="hy-rl">' + SN.ROLES.map(r => '<option value="' + r.id + '">' + esc(r.ad) + '</option>').join('') + '</select></div>' +
      '<p class="note">Davet bağlantısı e-postayla gider; ilk girişte iki adımlı doğrulama kurulumu istenir.</p>' +
      '<div class="hy-err" id="hy-err" role="alert"></div>' +
      '<div class="row"><button class="btn primary" type="button" id="hy-gonder">Daveti gönder</button><button class="btn" data-close type="button">Vazgeç</button></div>', false, 'hy-mt');
    box.querySelector('#hy-gonder').addEventListener('click', () => {
      const ad = box.querySelector('#hy-ad').value.trim();
      const ep = box.querySelector('#hy-ep').value.trim();
      const rl = box.querySelector('#hy-rl').value;
      const err = box.querySelector('#hy-err');
      if (!ad) { err.textContent = 'Ad soyad gerekli.'; box.querySelector('#hy-ad').focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ep)) { err.textContent = 'Geçerli bir e-posta adresi yazın.'; box.querySelector('#hy-ep').focus(); return; }
      const y = Y();
      if (y.kullanicilar.some(k => k.eposta && k.eposta.toLocaleLowerCase('tr-TR') === ep.toLocaleLowerCase('tr-TR'))) { err.textContent = 'Bu e-posta için davet zaten var.'; return; }
      y.kullanicilar.push({ id: 'u-' + Date.now(), ad: ad, eposta: ep, rol: rl, alt: 'Davet bekliyor', durum: 'davet', iki: false });
      SN.log(SN.kisi(), 'Kullanıcı davet edildi', ad + ' · ' + rolAd(rl));
      SN.save();
      SN.closeModal();
      SN.toast('Davet gönderildi: ' + ad + '.');
      SN.render();
    });
  }

  /* ======================================================================
     DENETİM KAYDI
     ====================================================================== */
  function eylemTuru(e) {
    const l = String(e || '').toLocaleLowerCase('tr-TR');
    if (/ölçüm|soru seti|tarama/.test(l)) return 'Ölçüm';
    if (/kullanıcı|davet|rol|erişim/.test(l)) return 'Kullanıcı ve erişim';
    if (/kural|kart|desen|senaryo|test|ajan|sürüm/.test(l)) return 'Kural ve test';
    if (/onay|karar|iade|düzelt|yayın|taslak|içerik/.test(l)) return 'Onay ve içerik';
    if (/dışa aktar/.test(l)) return 'Kayıt';
    return 'Diğer';
  }
  const TURLER = ['Onay ve içerik', 'Kural ve test', 'Ölçüm', 'Kullanıcı ve erişim', 'Kayıt', 'Diğer'];

  function kayitGoster(el) {
    const kimler = [];
    arr(S().log).forEach(l => { if (kimler.indexOf(l.kim) < 0) kimler.push(l.kim); });
    el.innerHTML = '<div class="vhead"><div><h1 class="h1">Denetim kaydı</h1><div class="sub">Kim, ne zaman, ne yaptı. Kayıtlar değiştirilemez; yalnız eklenir.</div></div><button class="btn" type="button" id="hy-aktar">Dışa aktar</button></div>' +
      '<div class="panel"><div class="hy-ctl"><div class="field"><label for="hy-q">Ara</label><input type="search" id="hy-q" placeholder="Eylem ya da ayrıntıda ara" autocomplete="off"></div>' +
      '<div class="field"><label for="hy-kim">Kişi</label><select class="in" id="hy-kim"><option value="">Tümü</option>' + kimler.map(k => '<option value="' + esc(k) + '">' + esc(k) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="hy-tur">Eylem türü</label><select class="in" id="hy-tur"><option value="">Tümü</option>' + TURLER.map(k => '<option value="' + esc(k) + '">' + esc(k) + '</option>').join('') + '</select></div></div>' +
      '<div class="muted small" id="hy-say" role="status" aria-live="polite"></div>' +
      '<div class="tablewrap" id="hy-liste"></div></div>';
    const q = el.querySelector('#hy-q'), kim = el.querySelector('#hy-kim'), tur = el.querySelector('#hy-tur');
    const LIM = 150;
    let tumu = false;
    function suz() {
      const a = q.value.trim().toLocaleLowerCase('tr-TR');
      return arr(S().log).filter(l => (!kim.value || l.kim === kim.value) && (!tur.value || eylemTuru(l.eylem) === tur.value) &&
        (!a || (String(l.eylem) + ' ' + String(l.detay) + ' ' + String(l.kim)).toLocaleLowerCase('tr-TR').indexOf(a) >= 0));
    }
    function ciz() {
      const f = suz();
      const toplam = arr(S().log).length;
      const goster = tumu ? f : f.slice(0, LIM);
      el.querySelector('#hy-say').textContent = f.length === toplam ? toplam + ' kayıt' : f.length + ' / ' + toplam + ' kayıt';
      const kap = el.querySelector('#hy-liste');
      if (!f.length) { kap.innerHTML = '<div class="empty">Bu süzgeçle eşleşen kayıt yok. Süzgeci gevşetin ya da aramayı temizleyin.</div>'; return; }
      kap.innerHTML = '<table class="stack"><thead><tr><th>Zaman</th><th>Kişi</th><th>Eylem</th><th>Ayrıntı</th></tr></thead><tbody>' +
        goster.map(l => '<tr><td data-l="Zaman" style="white-space:nowrap">' + esc(l.t) + '</td><td data-l="Kişi">' + esc(l.kim) + '</td><td data-l="Eylem"><b>' + esc(l.eylem) + '</b><div class="note">' + esc(eylemTuru(l.eylem)) + '</div></td><td data-l="Ayrıntı" class="hy-wrap">' + esc(l.detay || '') + '</td></tr>').join('') + '</tbody></table>' +
        (f.length > goster.length ? '<div class="row" style="margin-top:8px"><button class="btn" type="button" id="hy-hepsi">Tümünü göster (' + f.length + ')</button></div>' : '');
      const hp = kap.querySelector('#hy-hepsi');
      if (hp) hp.addEventListener('click', () => { tumu = true; ciz(); });
    }
    q.addEventListener('input', () => { tumu = false; ciz(); });
    kim.addEventListener('change', () => { tumu = false; ciz(); });
    tur.addEventListener('change', () => { tumu = false; ciz(); });
    el.querySelector('#hy-aktar').addEventListener('click', () => {
      const satirlar = arr(S().log);
      const hucre = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      const csv = '﻿' + ['Zaman,Kişi,Eylem,Ayrıntı'].concat(satirlar.map(l => [l.t, l.kim, l.eylem, l.detay].map(hucre).join(','))).join('\r\n');
      const bitti = ok => {
        SN.log(SN.kisi(), 'Denetim kaydı dışa aktarıldı', satirlar.length + ' satır · CSV');
        SN.toast(ok ? 'Denetim kaydı CSV olarak panoya kopyalandı (' + satirlar.length + ' satır).' : 'Bu görünümde kopyalanamadı; gerçek üründe CSV dosyası iner.');
        SN.render();
      };
      try { navigator.clipboard.writeText(csv).then(() => bitti(true), () => bitti(false)); } catch (e) { bitti(false); }
    });
    ciz();
  }

  /* ======================================================================
     KAYITLAR
     ====================================================================== */
  SN.register('onay', {
    title: 'Onay kuyruğu', short: 'Onay', order: 10, roles: ['hukuk'], icon: 'onay',
    badge: () => arr(SN.state.taslaklar).filter(t => t.durum === 'hukukta').length,
    render: (el, param) => { if (param) onayDetay(el, param); else onayListe(el); }
  });
  SN.register('kurallar', {
    title: 'Kural kartları', short: 'Kurallar', order: 20, roles: ['hukuk'], icon: 'kurallar',
    render: el => kurallarGoster(el)
  });
  SN.register('senaryolar', {
    title: 'Senaryolar ve test', short: 'Test', order: 30, roles: ['hukuk'], icon: 'senaryolar',
    render: el => senaryolarGoster(el)
  });
  SN.register('yonetim', {
    title: 'Pilot özeti', short: 'Özet', order: 10, roles: ['yonetici'], icon: 'yonetim',
    render: el => yonetimGoster(el)
  });
  SN.register('kayit', {
    title: 'Denetim kaydı', short: 'Kayıt', order: 90, roles: ['yonetici', 'hukuk'], icon: 'kayit',
    render: el => kayitGoster(el)
  });
})();
