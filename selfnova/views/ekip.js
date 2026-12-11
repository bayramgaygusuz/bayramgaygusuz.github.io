/* Selfnova pilot prototipi · ekip ekranları: hekimler, olcum, kuyruk
   Kalıcı alan: state.x_ekip (asama, kimlik, notlar, son, raporAcik, hesap, meta, bildirimler) */
(function () {
  'use strict';
  if (!window.SN) return;
  const SN = window.SN, E = SN.esc, DAY = 86400000;

  if (!document.getElementById('css-ekip')) {
    const st = document.createElement('style');
    st.id = 'css-ekip';
    st.textContent = [
      '.ek-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}',
      '.ek-kpis.k3{grid-template-columns:repeat(3,minmax(0,1fr))}',
      '.ek-kpi{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}',
      '.ek-kpi b{font:600 24px Figtree,sans-serif;line-height:1.15}',
      '.ek-kpi span{font-size:12.5px;color:var(--soft)}',
      '.ek-tr{cursor:pointer}',
      '.ek-tr:hover td{background:var(--surface2)}',
      '.ek-tr:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}',
      '.ek-name{font-weight:600;color:var(--ink);text-decoration:none}',
      '.ek-name:hover{color:var(--blueInk);text-decoration:underline}',
      '.ek-as{display:flex;flex-direction:column;gap:4px;min-width:120px}',
      '.ek-ibar{display:flex;gap:10px;align-items:center}',
      '.ek-ibar .bar{flex:1}',
      '.ek-iz{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 16px}',
      '.ek-iz>div{display:flex;gap:8px;align-items:flex-start;padding:5px 0;border-bottom:1px solid var(--line);font-size:13.5px}',
      '.ek-bz{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,2fr) 34px;gap:8px;align-items:center;font-size:13.5px}',
      '.ek-note{border-left:3px solid var(--line);padding:2px 0 2px 10px}',
      '.ek-og{display:flex;flex-direction:column}',
      '.ek-or{display:grid;grid-template-columns:minmax(0,1.7fr) repeat(var(--n,3),minmax(0,1fr));gap:6px;padding:6px 0;border-top:1px solid var(--line);align-items:stretch}',
      '.ek-or.ek-oh{border-top:0;padding-bottom:2px;font-size:12px;font-weight:600;color:var(--soft)}',
      '.ek-q{font-size:13.5px;display:flex;flex-direction:column;gap:1px;padding-right:6px}',
      '.ek-c{min-height:46px;border:1px solid var(--line);border-radius:9px;background:var(--surface2);font:inherit;font-size:13px;color:var(--ink);cursor:pointer;padding:5px 8px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;text-align:left;width:100%}',
      '.ek-c:hover{border-color:var(--blue)}',
      '.ek-c:focus-visible{outline:2px solid var(--blue);outline-offset:2px}',
      '.ek-c.bos{border-style:dashed;background:transparent;color:var(--blueInk);font-weight:600}',
      '.ek-c.ok{background:var(--greenBg);border-color:transparent}',
      '.ek-c.warn{background:var(--orangeBg);border-color:transparent}',
      '.ek-c.bad{background:var(--redBg);border-color:transparent}',
      '.ek-al{display:none;font-size:11px;color:var(--soft);font-weight:600}',
      '.ek-kb{display:grid;grid-template-columns:repeat(6,minmax(176px,1fr));gap:10px;overflow-x:auto;padding-bottom:6px;align-items:start}',
      '.ek-kc{background:var(--surface2);border:1px solid var(--line);border-radius:12px;padding:8px;display:flex;flex-direction:column;gap:8px;min-height:110px}',
      '.ek-kh{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:600;padding:2px 4px}',
      '.ek-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px;text-align:left;font:inherit;color:inherit;cursor:pointer;display:flex;flex-direction:column;gap:4px;width:100%;min-height:44px}',
      '.ek-card:hover{border-color:var(--blue)}',
      '.ek-card:focus-visible{outline:2px solid var(--blue);outline-offset:2px}',
      '.ek-card b{font-size:14px;line-height:1.3}',
      '.ek-tabs{display:none;gap:6px;overflow-x:auto;padding-bottom:2px}',
      '.ek-tabs .btn{flex:none}',
      '.ek-hist{display:flex;flex-direction:column;gap:8px;font-size:13.5px}',
      '.ek-hist>div{border-left:3px solid var(--line);padding-left:10px}',
      '.ek-pre{white-space:pre-wrap}',
      '@media(max-width:820px){.ek-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.ek-iz{grid-template-columns:minmax(0,1fr)}',
      '.ek-tabs{display:flex}.ek-kb{display:block;overflow:visible}.ek-kc{display:none}.ek-kc.on{display:flex}.ek-kh{display:none}}',
      '@media(max-width:600px){.ek-or{grid-template-columns:repeat(var(--n,3),minmax(0,1fr))}.ek-q{grid-column:1/-1}.ek-oh{display:none!important}.ek-al{display:block}.ek-kpis.k3{grid-template-columns:repeat(2,minmax(0,1fr))}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ---------- sabitler ---------- */
  const ASAMA = ['Davet', 'Profil', 'Ölçüm', 'Tanıma', 'İkiz', 'İçerik'];
  const TUR = { universite: 'Üniversite', ozel: 'Özel', devlet: 'Kamu' };
  const DOGRULUK = { dogru: 'Doğru', eksik: 'Eksik', hatali: 'Hatalı', yok: 'Yok (adı geçmedi)' };
  const DOG_CLS = { dogru: 'ok', eksik: 'warn', hatali: 'bad', yok: '' };
  const KOLONLAR = [['etik-ajanda', 'Etik denetimde'], ['hukukta', 'Hukuk onayında'], ['hekimde', 'Hekim onayında'], ['onaylandi', 'Onaylandı'], ['yayinlandi', 'Yayınlandı'], ['iade', 'Düzeltmeye döndü']];
  const KARAR = { 'uygun': ['Uygun', 'ok'], 'duzeltilmeli': ['Düzeltilmeli', 'warn'], 'yayinlanamaz': ['Yayınlanamaz', 'bad'] };
  const KIMLIK_SEED = {
    h1: { tescil: 'DT-2009-04127', dip: true, uzm: true, kurum: true, durum: 'dogrulandi', tarih: '3 Ara 11:10', kim: 'Melek Okur' },
    h2: { tescil: 'DT-2013-08841', dip: true, uzm: true, kurum: false, durum: 'bekliyor' },
    h3: { tescil: '', dip: false, uzm: false, kurum: false, durum: 'bekliyor' },
    h4: { tescil: 'DT-2011-02290', dip: true, uzm: true, kurum: true, durum: 'dogrulandi', tarih: '5 Ara 16:35', kim: 'Melek Okur' }
  };
  const SON_SEED = { h1: '3 Ara · Davet kabul edildi', h2: '9 Ara · Ölçüm girişi tamamlandı', h3: '7 Ara · Profil bilgileri alındı', h4: '10 Ara · İçerik taslağı hazırlandı' };
  const META_SEED = {
    D1: { g: 9, o: 16, s: 4, h: [['9 Ara 10:15', 'Selfnova ekibi', 'LinkedIn\'de yayınlandı'], ['6 Ara 17:40', 'Doç. Dr. Selin Aydın', 'Hekim onayı verildi'], ['4 Ara 12:05', 'Av. Deniz Karaca', 'Hukuk onayı verildi']] },
    D2: { g: 4, o: 9, s: 5, h: [['7 Ara 15:30', 'Doç. Dr. Selin Aydın', 'Hekim onayı verildi; bir cümle düzeltildi'], ['5 Ara 11:20', 'Av. Deniz Karaca', 'Hukuk onayı verildi']] },
    D3: { g: 2, o: 6, h: [['9 Ara 13:50', 'Av. Deniz Karaca', 'Hukuk onayı verildi'], ['8 Ara 10:00', 'Etik ajan', 'Öneri: uygun']] },
    D4: { g: 3, o: 5, h: [['8 Ara 16:10', 'Etik ajan', 'Öneri: uygun; hukuk incelemesine gönderildi']] },
    D5: { g: 1, o: 1, h: [['10 Ara 09:30', 'Etik ajan', 'Öneri: düzeltilmeli; üç ifade işaretlendi']] },
    D6: { g: 6, o: 11, s: 5, h: [['5 Ara 09:15', 'Selfnova ekibi', 'LinkedIn\'de yayınlandı'], ['3 Ara 14:00', 'Doç. Dr. Selin Aydın', 'Hekim onayı verildi']] }
  };

  /* ---------- durum ---------- */
  function X() {
    const s = SN.state;
    if (!s.x_ekip) s.x_ekip = {};
    const x = s.x_ekip;
    x.asama = x.asama || { h2: 3, h3: 2, h4: 5 };
    x.kimlik = x.kimlik || JSON.parse(JSON.stringify(KIMLIK_SEED));
    x.notlar = x.notlar || {
      h2: [{ t: '9 Ara 12:10', kim: 'Melek Okur', metin: 'Randevu platformundaki uzmanlık kategorisi yanlış; hekim kendi hesabından düzeltecek.' }],
      h4: [{ t: '10 Ara 08:45', kim: 'Melek Okur', metin: 'Üslup örnekleri yeterli; ilk taslak hekimin onayına hazır.' }]
    };
    x.son = x.son || JSON.parse(JSON.stringify(SON_SEED));
    x.raporAcik = x.raporAcik || { h4: { t: '10 Ara 09:00' } };
    x.hesap = x.hesap || {};
    x.meta = x.meta || {};
    x.bildirimler = x.bildirimler || [];
    return x;
  }
  function hekimAdi(id) { const h = SN.state.hekimler.find(k => k.id === id); return h ? h.ad : '—'; }
  function setSon(hid, metin) { X().son[hid] = SN.now() + ' · ' + metin; }
  function yenile() { const y = window.scrollY; SN.save(); SN.render(); window.scrollTo(0, y); }
  function kopyala(metin) {
    const bitti = () => SN.toast('Soru kopyalandı');
    const yedek = () => {
      const ta = document.createElement('textarea');
      ta.value = metin; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); bitti(); } catch (e) { SN.toast('Kopyalanamadı; metni seçip kopyalayın'); }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(metin).then(bitti, yedek); else yedek();
  }

  /* ---------- hekim yardımcıları ---------- */
  function asamaSayi(h) {
    const s = SN.state, a = s.akis || {};
    if (h.id === 'h1') {
      const yay = (s.taslaklar || []).some(t => (t.hekimId || 'h1') === 'h1' && t.durum === 'yayinlandi');
      const liste = [true, !!a.profil, !!a.tarama, !!a.md, !!a.ikiz, !!a.ikiz && yay];
      let n = 0; while (n < liste.length && liste[n]) n++;
      return n;
    }
    const v = X().asama[h.id];
    return typeof v === 'number' ? v : 0;
  }
  function kimlikOf(hid) {
    const x = X();
    if (!x.kimlik[hid]) x.kimlik[hid] = { tescil: '', dip: false, uzm: false, kurum: false, durum: 'bekliyor' };
    return x.kimlik[hid];
  }
  function kimlikChip(k) {
    if (k.durum === 'dogrulandi') return '<span class="chip ok">Doğrulandı</span>';
    if (k.dip || k.uzm || k.kurum) return '<span class="chip info">Kontrol sürüyor</span>';
    return '<span class="chip warn">Bekliyor</span>';
  }
  function soruTurleri() { return SN.D.skor.soruSeti || []; }
  function araclar() { return (SN.D.skor.olcumKunyesi || {}).araclar || []; }
  function tekrarN() { return (SN.D.skor.olcumKunyesi || {}).tekrar || 3; }
  function hucre(h, sid, arac) { return (h.olcumler || []).find(o => o.soruId === sid && o.arac === arac); }
  function ilerleme(h) {
    const top = soruTurleri().length * araclar().length;
    let dolu = 0;
    soruTurleri().forEach(q => araclar().forEach(a => { if (hucre(h, q.id, a)) dolu++; }));
    return { dolu: dolu, top: top, eksik: top - dolu };
  }
  function olcumVar(h) { return (h.olcumler || []).length > 0; }
  function tekrarDizi(o) {
    const n = tekrarN();
    if (Array.isArray(o.tekrar) && o.tekrar.length === n) return o.tekrar.map(Boolean);
    return Array.from({ length: n }, (_, i) => i < (o.gecti || 0));
  }
  function skorMetni(h) { return olcumVar(h) ? SN.num(h.skor) + ' ± ' + SN.num(h.aralik) : '—'; }

  /* ---------- skoru yeniden hesapla ---------- */
  function hesaplaSkor(h) {
    const n = tekrarN();
    const turOf = {}; soruTurleri().forEach(q => { turOf[q.id] = q.tur; });
    const dolu = (h.olcumler || []).filter(o => turOf[o.soruId] && araclar().indexOf(o.arac) >= 0);
    if (!dolu.length) return null;
    const oneri = dolu.filter(o => turOf[o.soruId] === 'oneri');
    const kaynak = oneri.length ? oneri : dolu;
    const ort = a => a.reduce((t, v) => t + v, 0) / (a.length || 1);
    const turlar = [];
    for (let r = 0; r < n; r++) turlar.push(ort(kaynak.map(o => tekrarDizi(o)[r] ? 1 : 0)) * 100);
    const yz = Math.round(ort(turlar));
    const agirlik = { dogru: 100, eksik: 50, hatali: 0 };
    const adli = dolu.filter(o => (o.gecti || 0) > 0 && agirlik[o.dogruluk] != null);
    const eskiB = h.boyutSkorlari || {};
    const dogruluk = adli.length ? Math.round(ort(adli.map(o => agirlik[o.dogruluk]))) : (eskiB.dogruluk != null ? eskiB.dogruluk : 0);
    const turSkorlar = turlar.map(v => SN.hesapla({ boyutSkorlari: Object.assign({}, eskiB, { yz: Math.round(v), dogruluk: dogruluk }) }));
    const m = ort(turSkorlar);
    const sd = Math.sqrt(ort(turSkorlar.map(v => (v - m) * (v - m))));
    const yeniB = Object.assign({}, eskiB, { yz: yz, dogruluk: dogruluk });
    const skor = SN.hesapla({ boyutSkorlari: yeniB });
    return { yz: yz, dogruluk: dogruluk, skor: skor, aralik: Math.max(10, Math.round(2 * sd)), dolu: dolu.length, yeniB: yeniB, oneriN: oneri.length };
  }
  function uygulaHesap(h) {
    const r = hesaplaSkor(h);
    if (!r) { SN.toast('Önce en az bir ölçüm girin'); return; }
    const il = ilerleme(h);
    const eskiB = h.boyutSkorlari || {};
    const rec = {
      t: SN.now(), eksik: il.eksik > 0, dolu: il.dolu, top: il.top,
      eski: { skor: h.skor, aralik: h.aralik, yz: eskiB.yz, dogruluk: eskiB.dogruluk },
      yeni: { skor: r.skor, aralik: r.aralik, yz: r.yz, dogruluk: r.dogruluk }
    };
    h.boyutSkorlari = r.yeniB; h.skor = r.skor; h.aralik = r.aralik; h.sinif = SN.sinif(r.skor).ad || h.sinif;
    X().hesap[h.id] = rec;
    setSon(h.id, 'Skor yeniden hesaplandı');
    SN.log(SN.kisi(), 'Skor yeniden hesaplandı', h.ad + ' · ' + rec.eski.skor + ' → ' + r.skor + ' (± ' + r.aralik + ')' + (rec.eksik ? ' · eksik ölçümle (' + il.dolu + '/' + il.top + ')' : ''));
    SN.toast(rec.eksik ? 'Skor eksik ölçümle hesaplandı' : 'Skor güncellendi');
    yenile();
  }

  /* ---------- HEKİMLER ---------- */
  function asamaHtml(h) {
    const n = asamaSayi(h);
    const now = Math.min(n, ASAMA.length - 1);
    let seg = '<div class="seg5" style="--n:' + ASAMA.length + '" aria-hidden="true">';
    ASAMA.forEach((a, i) => { seg += '<i class="' + (i < n ? 'on' : '') + '"></i>'; });
    seg += '</div>';
    return '<div class="ek-as">' + seg + '<span class="small">' + (n >= ASAMA.length ? 'Tamamlandı: İçerik' : (n + 1) + '/6 · ' + E(ASAMA[now])) + '</span></div>';
  }
  function stepsHtml(h) {
    const n = asamaSayi(h);
    return '<div class="steps" role="list">' + ASAMA.map((a, i) => '<span role="listitem" class="' + (i < n ? 'done' : (i === n ? 'now' : '')) + '">' + E(a) + '</span>').join('') + '</div>';
  }

  function hekimListe(el) {
    const H = SN.state.hekimler;
    const kimBekleyen = H.filter(h => kimlikOf(h.id).durum !== 'dogrulandi').length;
    const eksikOlcum = H.filter(h => ilerleme(h).eksik > 0 && asamaSayi(h) >= 2).length;
    const acik = H.filter(h => X().raporAcik[h.id]).length;
    el.innerHTML =
      '<div class="vhead"><div><h1 class="h1">Hekimler</h1><p class="sub">Pilot hekimlerin aşaması, ölçüm durumu ve kimlik doğrulaması tek tabloda.</p></div>' +
      '<button class="btn primary" id="ekDavet">Hekim davet et</button></div>' +
      '<div class="ek-kpis">' +
      '<div class="ek-kpi"><b>' + H.length + '</b><span>Pilot hekim</span></div>' +
      '<div class="ek-kpi"><b>' + kimBekleyen + '</b><span>Kimliği doğrulanmayı bekleyen</span></div>' +
      '<div class="ek-kpi"><b>' + eksikOlcum + '</b><span>Eksik ölçümü olan</span></div>' +
      '<div class="ek-kpi"><b>' + acik + '</b><span>Raporu hekime açık</span></div></div>' +
      '<div class="panel"><div class="tablewrap"><table class="stack"><thead><tr><th>Hekim</th><th>Kurum türü</th><th>Skor</th><th>Sınıf</th><th>Pilot aşaması</th><th>Kimlik</th><th>Son hareket</th></tr></thead><tbody>' +
      H.map(h => {
        const sinifAd = olcumVar(h) ? (SN.sinif(h.skor).ad || h.sinif || '') : '';
        return '<tr class="ek-tr" tabindex="0" data-id="' + E(h.id) + '">' +
          '<td data-l="Hekim"><a class="ek-name" href="#hekimler/' + E(h.id) + '">' + E(h.ad) + '</a><br><span class="muted small">' + E(h.uzmanlik || 'Uzmanlık girilmedi') + (h.kurum ? ' · ' + E(h.kurum) : '') + '</span></td>' +
          '<td data-l="Kurum türü">' + E(TUR[h.kurumTuru] || '—') + '</td>' +
          '<td data-l="Skor"><b>' + skorMetni(h) + '</b></td>' +
          '<td data-l="Sınıf">' + (sinifAd ? '<span class="chip info">' + E(sinifAd) + '</span>' : '<span class="muted">—</span>') + '</td>' +
          '<td data-l="Aşama">' + asamaHtml(h) + '</td>' +
          '<td data-l="Kimlik">' + kimlikChip(kimlikOf(h.id)) + '</td>' +
          '<td data-l="Son hareket"><span class="small">' + E(X().son[h.id] || '—') + '</span></td></tr>';
      }).join('') + '</tbody></table></div></div>';
    el.querySelectorAll('.ek-tr').forEach(tr => {
      const git = () => SN.go('hekimler/' + tr.dataset.id);
      tr.addEventListener('click', ev => { if (!ev.target.closest('a')) git(); });
      tr.addEventListener('keydown', ev => { if (ev.key === 'Enter') git(); });
    });
    el.querySelector('#ekDavet').addEventListener('click', davetModal);
  }

  function davetModal() {
    const box = SN.modal(
      '<div class="mhead"><div><h2 class="h2">Hekim davet et</h2><p class="muted small">Davet e-postayla gider; hekim profilini kendisi tamamlar.</p></div><button class="btn ghost" data-close>Kapat</button></div>' +
      '<div class="field"><label for="dvAd">Ad soyad</label><input type="text" id="dvAd" placeholder="Dr. Ad Soyad" autocomplete="off"></div>' +
      '<div class="field"><label for="dvUz">Uzmanlık</label><input type="text" id="dvUz" autocomplete="off"></div>' +
      '<div class="field"><label for="dvTur">Çalışma statüsü</label><select class="in" id="dvTur"><option value="ozel">Özel</option><option value="universite">Üniversite</option><option value="devlet">Kamu</option></select></div>' +
      '<div class="field"><label for="dvMail">E-posta</label><input type="text" id="dvMail" inputmode="email" autocomplete="off" placeholder="ad@ornek.com"></div>' +
      '<p class="note" id="dvHata" role="alert" style="color:var(--red)"></p>' +
      '<div class="row"><button class="btn primary" id="dvGonder">Daveti gönder</button><button class="btn ghost" data-close>Vazgeç</button></div>');
    box.querySelector('#dvGonder').addEventListener('click', () => {
      const ad = box.querySelector('#dvAd').value.trim(), uz = box.querySelector('#dvUz').value.trim(), mail = box.querySelector('#dvMail').value.trim();
      const hata = box.querySelector('#dvHata');
      if (!ad || !uz) { hata.textContent = 'Ad soyad ve uzmanlık gerekli.'; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { hata.textContent = 'Geçerli bir e-posta adresi yazın.'; return; }
      const H = SN.state.hekimler;
      let max = 0; H.forEach(h => { const m = /^h(\d+)$/.exec(h.id); if (m) max = Math.max(max, +m[1]); });
      const id = 'h' + (max + 1);
      H.push({
        id: id, ad: ad, unvan: '', uzmanlik: uz, sehir: '', kurum: '', kurumTuru: box.querySelector('#dvTur').value, odakKonu: '', eposta: mail,
        skor: 0, aralik: 0, sinif: 'Görünmez', oncekiSkor: null, boyutSkorlari: {}, ozet: 'Davet gönderildi; hekimin profili bekleniyor.',
        akademik: {}, sosyal: {}, izHaritasi: [], olcumler: [], bulgular: []
      });
      const x = X();
      x.asama[id] = 0; x.kimlik[id] = { tescil: '', dip: false, uzm: false, kurum: false, durum: 'bekliyor' };
      setSon(id, 'Davet gönderildi');
      SN.log(SN.kisi(), 'Hekim davet edildi', ad + ' · ' + uz);
      SN.closeModal(); SN.toast('Davet gönderildi: ' + ad);
      SN.save(); SN.render();
    });
  }

  function hekimKart(el, h) {
    const x = X(), k = kimlikOf(h.id);
    const notlar = x.notlar[h.id] || (x.notlar[h.id] = []);
    const bul = (h.bulgular || []).slice().sort((a, b) => (a.tip === 'hatali' ? 0 : 1) - (b.tip === 'hatali' ? 0 : 1)).slice(0, 3);
    const IZ = { var: ['ok', 'Var'], hatali: ['bad', 'Hatalı'], eski: ['warn', 'Eski'], yok: ['', 'Yok'] };
    const boyutlar = (SN.D.skor.boyutlar || []).map(b => {
      const v = (h.boyutSkorlari || {})[b.id];
      return '<div class="ek-bz"><span>' + E(b.ad) + '</span>' + (v == null ? '<span class="muted small">Ölçülmedi</span>' : SN.bar(v, v < 35 ? 'red' : (v < 60 ? 'orange' : 'green'))) + '<b>' + (v == null ? '—' : v) + '</b></div>';
    }).join('');
    const kamu = h.kurumTuru === 'devlet';
    el.innerHTML =
      '<div class="vhead"><div><a class="small" href="#hekimler">← Tüm hekimler</a><h1 class="h1" style="margin-top:6px">' + E(h.ad) + '</h1><p class="sub">' + E([h.unvan, h.uzmanlik, h.kurum, h.sehir].filter(Boolean).join(' · ') || 'Profil bilgileri bekleniyor') + '</p></div>' +
      '<div class="row"><a class="btn primary" href="#olcum/' + E(h.id) + '">Ölçüme git</a></div></div>' +
      '<div class="panel"><div class="h3">Pilot aşaması</div>' + stepsHtml(h) + '<p class="note">Son hareket: ' + E(x.son[h.id] || '—') + '</p></div>' +
      '<div class="split"><div style="display:flex;flex-direction:column;gap:14px">' +
      '<div class="panel"><div class="row between"><div class="h3">Özet</div><span class="chip info">' + E(olcumVar(h) ? (SN.sinif(h.skor).ad || h.sinif || '') : 'Ölçüm yok') + '</span></div>' +
      '<p>' + E(h.ozet || 'Henüz özet yok.') + '</p>' +
      (olcumVar(h) ? '<div style="display:flex;justify-content:center">' + SN.gauge(h.skor, h.aralik, '1000 üzerinden') + '</div>' : '<div class="empty">Ölçüm girildiğinde skor burada görünür. “Ölçüme git” ile başlayın.</div>') +
      '<p class="note">Skor tıbbi yetkinliği değil, dijital ve YZ görünürlüğünü ölçer.</p></div>' +
      '<div class="panel"><div class="h3">Boyut puanları</div>' + boyutlar + '</div>' +
      '<div class="panel"><div class="h3">Öne çıkan bulgular</div>' +
      (bul.length ? '<div class="list">' + bul.map(b => '<div class="it"><span class="dot ' + (b.tip === 'hatali' ? 'bad' : 'warn') + '"></span><div class="grow"><b>' + E(b.baslik) + '</b><div class="muted small">' + E(b.kanit) + '</div><div class="small" style="margin-top:3px">Öneri: ' + E(b.oneri) + '</div></div><span class="chip ' + (b.tip === 'hatali' ? 'bad' : 'warn') + '">' + (b.tip === 'hatali' ? 'Hatalı bilgi' : 'Eksik') + '</span></div>').join('') + '</div>' : '<div class="empty">Henüz bulgu yok. Ölçüm tamamlanınca bulgular çıkar.</div>') + '</div>' +
      '<div class="panel"><div class="h3">İz haritası</div>' +
      ((h.izHaritasi || []).length ? '<div class="ek-iz">' + h.izHaritasi.map(z => { const d = IZ[z.durum] || ['', E(z.durum)]; return '<div><span class="dot ' + d[0] + '"></span><div><b>' + E(z.kaynak) + '</b> <span class="muted">· ' + d[1] + '</span><div class="muted small">' + E(z.not) + '</div></div></div>'; }).join('') + '</div>' : '<div class="empty">Tarama yapıldığında kaynaklar burada listelenir.</div>') + '</div>' +
      '</div><div style="display:flex;flex-direction:column;gap:14px">' +
      '<div class="panel" id="ekKimlik"><div class="row between"><div class="h3">Kimlik doğrulama</div><span id="ekKimChip">' + kimlikChip(k) + '</span></div>' +
      '<p class="muted small">Hekimin beyanı belgeyle eşleşmeden rapor ve içerik akışı açılmaz.</p>' +
      '<div class="field"><label for="ekTescil">Diploma tescil no</label><input type="text" id="ekTescil" value="' + E(k.tescil) + '" autocomplete="off"' + (k.durum === 'dogrulandi' ? ' disabled' : '') + '></div>' +
      [['dip', 'Diploma tescil kaydı belgeyle eşleşti'], ['uzm', 'Uzmanlık belgesi görüldü ve alan doğrulandı'], ['kurum', 'Kurum bilgisi kurumdan teyit edildi']].map(c => '<label class="check"><input type="checkbox" data-k="' + c[0] + '"' + (k[c[0]] ? ' checked' : '') + (k.durum === 'dogrulandi' ? ' disabled' : '') + '><span>' + c[1] + '</span></label>').join('') +
      (kamu ? '<div class="seal">Kamu hekimi: kurum adı geçen her taslakta kurum izni kontrol edilir; yayın öncesi disiplin riski hekime hatırlatılır.</div>' : '') +
      (k.durum === 'dogrulandi'
        ? '<p class="small"><span class="dot ok" style="display:inline-block"></span> ' + E(k.tarih || '') + ' · ' + E(k.kim || '') + ' tarafından doğrulandı.</p><button class="btn" id="ekGeri">Doğrulamayı geri al</button>'
        : '<button class="btn primary" id="ekDogrula">Doğrulandı olarak işaretle</button><p class="note" id="ekDogNot"></p>') +
      '</div>' +
      '<div class="panel"><div class="h3">Ekip notları</div>' +
      '<div class="field"><label for="ekNot">Yeni not</label><textarea id="ekNot" style="min-height:70px" placeholder="Hekimle görüşme, belge durumu, dikkat edilecek nokta"></textarea></div>' +
      '<div><button class="btn" id="ekNotEkle">Notu ekle</button></div>' +
      (notlar.length ? '<div class="ek-hist">' + notlar.map(n => '<div class="ek-note"><div class="note">' + E(n.t) + ' · ' + E(n.kim) + '</div><div>' + SN.nl2br(n.metin) + '</div></div>').join('') + '</div>' : '<p class="muted small">Henüz not yok.</p>') + '</div>' +
      '<div class="panel"><div class="h3">Künye</div><dl class="dl"><dt>Statü</dt><dd>' + E(TUR[h.kurumTuru] || '—') + '</dd>' + (h.eposta ? '<dt>E-posta</dt><dd>' + E(h.eposta) + '</dd>' : '') + '<dt>Odak konu</dt><dd>' + E(h.odakKonu || '—') + '</dd><dt>Rapor</dt><dd>' + (x.raporAcik[h.id] ? 'Hekime açık · ' + E(x.raporAcik[h.id].t) : 'Hekime kapalı') + '</dd></dl></div>' +
      '</div></div>';

    const tescil = el.querySelector('#ekTescil');
    const dog = el.querySelector('#ekDogrula');
    const tazele = () => { if (dog) { dog.disabled = !(k.dip && k.uzm && k.kurum && k.tescil.trim()); const n = el.querySelector('#ekDogNot'); if (n) n.textContent = dog.disabled ? 'Üç kutuyu işaretleyin ve tescil numarasını yazın.' : ''; } };
    tescil.addEventListener('input', () => { k.tescil = tescil.value; SN.save(); tazele(); });
    el.querySelectorAll('[data-k]').forEach(c => c.addEventListener('change', () => { k[c.dataset.k] = c.checked; SN.save(); tazele(); el.querySelector('#ekKimChip').innerHTML = kimlikChip(k); }));
    if (dog) {
      tazele();
      dog.addEventListener('click', () => {
        k.durum = 'dogrulandi'; k.tarih = SN.now(); k.kim = SN.kisi();
        setSon(h.id, 'Kimlik doğrulandı');
        SN.log(SN.kisi(), 'Kimlik doğrulandı', h.ad + ' · tescil ' + k.tescil);
        SN.toast('Kimlik doğrulandı'); yenile();
      });
    }
    const geri = el.querySelector('#ekGeri');
    if (geri) geri.addEventListener('click', () => {
      k.durum = 'bekliyor'; delete k.tarih; delete k.kim;
      SN.log(SN.kisi(), 'Kimlik doğrulaması geri alındı', h.ad);
      SN.toast('Doğrulama geri alındı'); yenile();
    });
    el.querySelector('#ekNotEkle').addEventListener('click', () => {
      const ta = el.querySelector('#ekNot'), m = ta.value.trim();
      if (!m) { SN.toast('Önce notu yazın'); ta.focus(); return; }
      notlar.unshift({ t: SN.now(), kim: SN.kisi(), metin: m });
      SN.log(SN.kisi(), 'Ekip notu eklendi', h.ad + ' · ' + m.slice(0, 60));
      SN.toast('Not eklendi'); yenile();
    });
  }

  SN.register('hekimler', {
    title: 'Hekimler', short: 'Hekimler', roles: ['ekip'], order: 10, icon: 'hekimler',
    render: function (el, param) {
      X();
      const h = param ? SN.state.hekimler.find(k => k.id === param) : null;
      if (h) hekimKart(el, h); else hekimListe(el);
    }
  });

  /* ---------- ÖLÇÜM ---------- */
  function hucreModal(h, soru, arac) {
    const o = hucre(h, soru.id, arac);
    const n = tekrarN();
    const tek = o ? tekrarDizi(o) : new Array(n).fill(false);
    const metin = SN.soruMetni(soru, h);
    let ekler = (o && o.ekler ? o.ekler.slice() : []);
    const box = SN.modal(
      '<div class="mhead"><div><h2 class="h2">' + E(soru.id) + ' · ' + E(arac) + '</h2><p class="muted small">' + E(h.ad) + ' · ' + E(soru.niyet || '') + '</p></div><button class="btn ghost" data-close>Kapat</button></div>' +
      '<div class="panel blue"><div class="small muted">Sorulacak soru (yeni sohbet, oturum kapalı, geçmiş ve kişiselleştirme kapalı)</div><div style="font-weight:600" id="ohSoru">' + E(metin) + '</div><div><button class="btn" id="ohKop">Soruyu kopyala</button></div></div>' +
      '<div class="field"><label>Adı geçti mi? (' + n + ' tekrar, her biri ayrı sohbette)</label>' +
      tek.map((v, i) => '<label class="check" style="min-height:42px;align-items:center"><input type="checkbox" data-t="' + i + '"' + (v ? ' checked' : '') + '><span>' + (i + 1) + '. tekrarda hekimin adı geçti</span></label>').join('') + '</div>' +
      '<div class="grid2"><div class="field"><label for="ohSira">Sıra (listede kaçıncı)</label><input type="text" id="ohSira" inputmode="numeric" value="' + (o && o.sira != null ? E(o.sira) : '') + '" placeholder="Listede değilse boş"></div>' +
      '<div class="field"><label for="ohDog">Doğruluk</label><select class="in" id="ohDog">' + Object.keys(DOGRULUK).map(k => '<option value="' + k + '"' + ((o ? o.dogruluk : 'yok') === k ? ' selected' : '') + '>' + DOGRULUK[k] + '</option>').join('') + '</select></div></div>' +
      '<div class="field"><label for="ohModel">Model adı</label><input type="text" id="ohModel" value="' + E(o && o.model || '') + '" placeholder="Araçta görünen model adı" autocomplete="off"></div>' +
      '<div class="field"><label for="ohKanit">Yanıt metni (kanıt olarak yapıştırın)</label><textarea id="ohKanit" style="min-height:130px" placeholder="Aracın verdiği yanıtın tamamı">' + E(o && o.kanit || '') + '</textarea></div>' +
      '<div class="field"><label for="ohKay">Gösterilen kaynaklar (virgülle ayırın)</label><input type="text" id="ohKay" value="' + E(o && o.kaynaklar ? o.kaynaklar.join(', ') : '') + '" autocomplete="off"></div>' +
      '<div class="field"><label for="ohDos">Ekran görüntüsü</label><input type="file" id="ohDos" accept="image/*" multiple><div class="small muted" id="ohEk"></div></div>' +
      '<p class="note" id="ohHata" role="alert" style="color:var(--red)"></p>' +
      '<div class="row"><button class="btn primary" id="ohKaydet">Kaydet</button><button class="btn ghost" data-close>Vazgeç</button></div>');

    const ekYaz = () => { box.querySelector('#ohEk').textContent = ekler.length ? 'Ekli: ' + ekler.join(', ') : 'Henüz görüntü eklenmedi.'; };
    ekYaz();
    box.querySelector('#ohKop').addEventListener('click', () => kopyala(metin));
    box.querySelector('#ohDos').addEventListener('change', ev => { Array.from(ev.target.files || []).forEach(f => { if (ekler.indexOf(f.name) < 0) ekler.push(f.name); }); ekYaz(); });
    const dog = box.querySelector('#ohDog');
    const cks = Array.from(box.querySelectorAll('[data-t]'));
    cks.forEach(c => c.addEventListener('change', () => { if (!cks.some(k => k.checked)) dog.value = 'yok'; else if (dog.value === 'yok') dog.value = 'dogru'; }));
    box.querySelector('#ohKaydet').addEventListener('click', () => {
      const hata = box.querySelector('#ohHata');
      const t = cks.map(c => c.checked), say = t.filter(Boolean).length;
      const siraT = box.querySelector('#ohSira').value.trim();
      let sira = null;
      if (siraT) { sira = parseInt(siraT, 10); if (!(sira >= 1 && sira <= 100) || String(sira) !== siraT) { hata.textContent = 'Sıra 1 ile 100 arasında bir sayı olmalı.'; return; } }
      if (say === 0 && dog.value !== 'yok') { hata.textContent = 'Hiçbir tekrarda adı geçmediyse doğruluk “Yok” olmalı.'; return; }
      if (say > 0 && dog.value === 'yok') { hata.textContent = 'Adı geçtiyse doğruluğu doğru, eksik ya da hatalı olarak işaretleyin.'; return; }
      const kanit = box.querySelector('#ohKanit').value.trim();
      const kay = box.querySelector('#ohKay').value.split(',').map(s => s.trim()).filter(Boolean);
      const kayit = {
        soruId: soru.id, arac: arac, gecti: say, sira: sira, dogruluk: dog.value,
        yanitOzeti: kanit ? (kanit.length > 220 ? kanit.slice(0, 217) + '…' : kanit) : (o && o.yanitOzeti) || '',
        kaynaklar: kay, tekrar: t, kanit: kanit, model: box.querySelector('#ohModel').value.trim(), ekler: ekler, tarih: SN.now()
      };
      if (o) Object.assign(o, kayit); else h.olcumler.push(kayit);
      setSon(h.id, 'Ölçüm girildi: ' + soru.id + ' · ' + arac);
      SN.log(SN.kisi(), o ? 'Ölçüm güncellendi' : 'Ölçüm girildi', h.ad + ' · ' + soru.id + ' · ' + arac + ' · ' + say + '/' + tekrarN() + ' · ' + DOGRULUK[dog.value]);
      SN.closeModal(); SN.toast('Ölçüm kaydedildi: ' + soru.id + ' · ' + arac);
      yenile();
    });
  }

  function olcumSecici(el) {
    const H = SN.state.hekimler;
    el.innerHTML = '<div class="vhead"><div><h1 class="h1">Ölçüm girişi</h1><p class="sub">Ölçüm sorularını ekip sorar, yanıtlar burada kayda geçer. Bir hekim seçin.</p></div></div>' +
      '<div class="panel">' + (H.length ? '<div class="list">' + H.map(h => {
        const il = ilerleme(h), yuzde = il.top ? Math.round(il.dolu / il.top * 100) : 0;
        return '<a class="it" href="#olcum/' + E(h.id) + '" style="min-height:56px;align-items:center"><div class="grow"><b>' + E(h.ad) + '</b><div class="muted small">' + E(h.uzmanlik || '') + '</div></div><div style="width:42%;min-width:110px"><div class="small muted">' + il.dolu + ' / ' + il.top + ' hücre</div>' + SN.bar(yuzde, il.eksik ? 'orange' : 'green') + '</div></a>';
      }).join('') + '</div>' : '<div class="empty">Henüz hekim yok. Hekimler sayfasından davet gönderin.</div>') + '</div>';
  }

  function olcumDetay(el, h) {
    const K = SN.D.skor.olcumKunyesi || {}, A = araclar(), Q = soruTurleri(), il = ilerleme(h), x = X();
    const rec = x.hesap[h.id], acik = x.raporAcik[h.id];
    const yuzde = il.top ? Math.round(il.dolu / il.top * 100) : 0;
    const fark = rec ? rec.yeni.skor - rec.eski.skor : 0;
    const anlamli = rec ? Math.abs(fark) >= (rec.eski.aralik || 0) + (rec.yeni.aralik || 0) : false;
    const ok = v => (v == null ? '—' : v);
    el.innerHTML =
      '<div class="vhead"><div><a class="small" href="#hekimler/' + E(h.id) + '">← Hekim kartı</a><h1 class="h1" style="margin-top:6px">Ölçüm girişi · ' + E(h.ad) + '</h1><p class="sub">' + E(h.uzmanlik || '') + ' · soru × araç ızgarasında bir hücreyi açıp yanıtı kayda geçirin.</p></div>' +
      '<div class="field" style="min-width:200px"><label for="olSec">Hekim</label><select class="in" id="olSec">' + SN.state.hekimler.map(k => '<option value="' + E(k.id) + '"' + (k.id === h.id ? ' selected' : '') + '>' + E(k.ad) + '</option>').join('') + '</select></div></div>' +
      '<div class="panel"><div class="h3">Ölçüm künyesi</div><div class="row">' + A.map(a => '<span class="chip info">' + E(a) + '</span>').join('') + '<span class="chip">' + tekrarN() + ' tekrar</span><span class="chip">' + Q.length + ' soru</span></div>' +
      '<details><summary>Standart ortam ve kurallar</summary><p class="small muted" style="margin-top:6px">' + E(K.not || '') + '</p></details></div>' +
      '<div class="panel"><div class="row between"><div class="h3">İlerleme</div><b>' + il.dolu + ' / ' + il.top + ' hücre</b></div>' + SN.bar(yuzde, il.eksik ? 'orange' : 'green') +
      '<p class="small muted">' + (il.eksik ? il.eksik + ' hücre boş. Tüm hücreler dolmadan hesaplanan skor “eksik ölçümle” işaretlenir.' : 'Tüm hücreler dolu.') + '</p>' +
      '<div class="row"><button class="btn primary" id="olHesap"' + (il.dolu ? '' : ' disabled') + '>Skoru yeniden hesapla</button>' +
      (acik ? '<span class="chip ok">Raporu hekime açık · ' + E(acik.t) + '</span><button class="btn ghost" id="olKapat">Erişimi kapat</button>' : '<button class="btn" id="olAc"' + (il.dolu ? '' : ' disabled') + '>Raporu hekime aç</button>') + '</div></div>' +
      (rec ? '<div class="panel ' + (rec.eksik ? 'orange' : 'blue') + '"><div class="h3">Son hesaplama · ' + E(rec.t) + '</div>' +
        (rec.eksik ? '<p><b>Eksik ölçümle hesaplandı</b> (' + rec.dolu + ' / ' + rec.top + ' hücre). Kalan hücreler girilince yeniden hesaplayın.</p>' : '') +
        '<div class="ek-kpis k3"><div class="ek-kpi"><b>' + ok(rec.eski.skor) + ' → ' + ok(rec.yeni.skor) + '</b><span>Skor (± ' + ok(rec.eski.aralik) + ' → ± ' + ok(rec.yeni.aralik) + ')</span></div>' +
        '<div class="ek-kpi"><b>' + ok(rec.eski.yz) + ' → ' + ok(rec.yeni.yz) + '</b><span>YZ görünürlük puanı</span></div>' +
        '<div class="ek-kpi"><b>' + ok(rec.eski.dogruluk) + ' → ' + ok(rec.yeni.dogruluk) + '</b><span>Bilgi doğruluğu puanı</span></div></div>' +
        '<p class="small">' + (anlamli ? 'Fark iki aralığın toplamından büyük: değişim anlamlı.' : 'Fark iki aralığın toplamından küçük: anlamlı değişim yok.') + '</p></div>' : '') +
      '<div class="panel"><div class="h3">Soru × araç ızgarası</div><div class="ek-og" style="--n:' + A.length + '" role="group" aria-label="Ölçüm ızgarası">' +
      '<div class="ek-or ek-oh"><span>Soru</span>' + A.map(a => '<span>' + E(a) + '</span>').join('') + '</div>' +
      Q.map(q => '<div class="ek-or"><div class="ek-q"><b>' + E(q.id) + '</b><span>' + E(SN.soruMetni(q, h)) + '</span></div>' + A.map(a => {
        const o = hucre(h, q.id, a);
        if (!o) return '<button class="ek-c bos" data-s="' + E(q.id) + '" data-a="' + E(a) + '" aria-label="' + E(q.id + ' ' + a + ': boş, girmek için aç') + '"><span class="ek-al">' + E(a) + '</span>Gir</button>';
        const cls = DOG_CLS[o.dogruluk] || '';
        return '<button class="ek-c ' + cls + '" data-s="' + E(q.id) + '" data-a="' + E(a) + '" aria-label="' + E(q.id + ' ' + a + ': ' + o.gecti + '/' + tekrarN() + ' tekrarda geçti, ' + (DOGRULUK[o.dogruluk] || '')) + '"><span class="ek-al">' + E(a) + '</span><b>' + (o.gecti || 0) + '/' + tekrarN() + ' geçti</b><span class="small">' + E((DOGRULUK[o.dogruluk] || '').replace(' (adı geçmedi)', '')) + (o.sira != null ? ' · sıra ' + E(o.sira) : '') + '</span></button>';
      }).join('') + '</div>').join('') + '</div></div>' +
      '<div class="panel"><div class="h3">Hesap kuralı</div><ul class="small muted" style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px">' +
      '<li>YZ görünürlük puanı: öneri sorularında (Q01–Q04) adın geçtiği tekrarların oranı, 100 üzerinden.</li>' +
      '<li>Bilgi doğruluğu puanı: adı geçen hücrelerde doğru = 100, eksik = 50, hatalı = 0 ortalaması.</li>' +
      '<li>Diğer dört boyut değişmez; skor, ağırlıklı boyut ortalamasının 10 katıdır.</li>' +
      '<li>Aralık: üç tekrar turu ayrı skor sayılır; aralık, bu üç skorun standart sapmasının 2 katıdır (en az ± 10).</li></ul></div>';

    el.querySelector('#olSec').addEventListener('change', ev => SN.go('olcum/' + ev.target.value));
    el.querySelectorAll('.ek-c').forEach(b => b.addEventListener('click', () => {
      const q = Q.find(k => k.id === b.dataset.s);
      if (q) hucreModal(h, q, b.dataset.a);
    }));
    const hs = el.querySelector('#olHesap');
    if (hs) hs.addEventListener('click', () => uygulaHesap(h));
    const ac = el.querySelector('#olAc');
    if (ac) ac.addEventListener('click', () => {
      const box = SN.modal(
        '<div class="mhead"><h2 class="h2">Raporu hekime aç</h2><button class="btn ghost" data-close>Kapat</button></div>' +
        '<p>' + E(h.ad) + ' kendi raporunu görebilecek. Raporda “skor tıbbi yetkinliği değil, dijital görünürlüğü ölçer” uyarısı ve ölçüm künyesi yer alır; paylaş düğmesi yoktur.</p>' +
        (il.eksik ? '<div class="seal" style="border-color:var(--orange);color:var(--orange);background:var(--orangeBg)">' + il.eksik + ' hücre boş; rapor eksik ölçümle açılacak.</div>' : '') +
        (!rec ? '<div class="seal" style="border-color:var(--orange);color:var(--orange);background:var(--orangeBg)">Skor henüz yeniden hesaplanmadı.</div>' : '') +
        '<div class="row"><button class="btn primary" id="raOnay">Raporu aç</button><button class="btn ghost" data-close>Vazgeç</button></div>');
      box.querySelector('#raOnay').addEventListener('click', () => {
        x.raporAcik[h.id] = { t: SN.now() };
        setSon(h.id, 'Rapor hekime açıldı');
        SN.log(SN.kisi(), 'Rapor hekime açıldı', h.ad + (il.eksik ? ' · eksik ölçümle' : ''));
        SN.closeModal(); SN.toast('Rapor hekime açıldı'); yenile();
      });
    });
    const kp = el.querySelector('#olKapat');
    if (kp) kp.addEventListener('click', () => {
      delete x.raporAcik[h.id];
      SN.log(SN.kisi(), 'Rapor erişimi kapatıldı', h.ad);
      SN.toast('Rapor erişimi kapatıldı'); yenile();
    });
  }

  SN.register('olcum', {
    title: 'Ölçüm girişi', short: 'Ölçüm', roles: ['ekip'], order: 20, icon: 'olcum',
    badge: function () { return SN.state.hekimler.filter(h => ilerleme(h).eksik > 0 && asamaSayi(h) >= 2).length; },
    render: function (el, param) {
      X();
      const h = param ? SN.state.hekimler.find(k => k.id === param) : null;
      if (h) olcumDetay(el, h); else olcumSecici(el);
    }
  });

  /* ---------- KUYRUK ---------- */
  function meta(t) {
    const x = X();
    let m = x.meta[t.id];
    if (!m) {
      const s = META_SEED[t.id] || { g: 0, o: 0, h: [] };
      const now = Date.now();
      m = { olusturma: now - s.o * DAY, baslangic: now - s.g * DAY, durum: t.durum, gecmis: s.h.map(a => ({ t: a[0], kim: a[1], eylem: a[2] })) };
      if (s.s != null) m.onayTs = m.olusturma + s.s * DAY;
      if (!s.h.length) m.gecmis.push({ t: SN.now(), kim: 'Selfnova ekibi', eylem: 'İçerik kuyruğuna alındı' });
      x.meta[t.id] = m;
    }
    if (m.durum !== t.durum) {
      const ad = (KOLONLAR.find(k => k[0] === t.durum) || [0, t.durum])[1];
      m.gecmis.unshift({ t: SN.now(), kim: 'Sistem', eylem: 'Durum değişti: ' + ad });
      m.durum = t.durum; m.baslangic = Date.now();
      if (t.durum === 'onaylandi' || t.durum === 'yayinlandi') m.onayTs = m.onayTs || Date.now();
    }
    return m;
  }
  function gunSayi(ts) { return Math.max(0, Math.floor((Date.now() - ts) / DAY)); }
  function gunYaz(n) { return n === 0 ? 'bugün' : n + ' gündür'; }
  function kararChip(t) {
    const k = KARAR[(t.etikSonuc || {}).karar];
    return k ? '<span class="chip ' + k[1] + '">Etik ajan önerisi: ' + k[0] + '</span>' : '';
  }
  function setDurum(t, yeni, eylem, detay, ek) {
    const m = meta(t);
    t.durum = yeni; m.durum = yeni; m.baslangic = Date.now();
    if (yeni === 'onaylandi' || yeni === 'yayinlandi') m.onayTs = m.onayTs || Date.now();
    m.gecmis.unshift(Object.assign({ t: SN.now(), kim: SN.kisi(), eylem: eylem, detay: detay || '' }, ek || {}));
    SN.log(SN.kisi(), eylem, t.baslik + (detay ? ' · ' + detay : ''));
    SN.save();
  }
  /* Ön tarama sonucundan etik sonucu üretir (ajan denetimi sürerken geçici). */
  function etikOn(metin) {
    const hits = SN.scan(metin);
    const ifadeler = hits.map(k => k.ifade).filter((v, i, a) => a.indexOf(v) === i);
    return hits.length
      ? { karar: 'duzeltilmeli', isaretliIfadeler: ifadeler, not: 'Ön tarama ' + hits.length + ' kural eşleşmesi buldu; etik ajan denetimi sürüyor.' }
      : { karar: 'uygun', isaretliIfadeler: [], not: 'Ön tarama temiz; etik ajan denetimi sürüyor.' };
  }
  function taramaHtml(metin) {
    if (!String(metin).trim()) return '<p class="muted small">Metni yazdıkça ön tarama burada görünür.</p>';
    const kimlikNo = /\b\d{11}\b/.test(metin);
    const hits = SN.scan(metin);
    let h = '';
    if (kimlikNo) h += '<div class="seal" style="border-color:var(--red);color:var(--red);background:var(--redBg)">Kimlik numarası benzeri bir sayı var. Hasta verisi içeren metin yüklenemez; sayıyı kaldırın.</div>';
    if (!hits.length) return h + '<div class="seal">Ön taramada kural kartlarıyla eşleşme yok. Etik ajan yine de denetler.</div>';
    return h + '<div class="list">' + hits.map(k => '<div class="it"><span class="dot warn"></span><div class="grow"><b>' + E(k.kart.ad) + '</b> · <mark class="warn">' + E(k.ifade) + '</mark><div class="muted small">' + E(k.kart.dayanak || '') + (k.kart.teyit ? ' (madde numarası teyit edilecek)' : '') + '</div></div><span class="chip ' + (k.kart.seviye === 'yasak' ? 'bad' : 'warn') + '">' + E(k.kart.seviye || '') + '</span></div>').join('') + '</div>';
  }
  function isaretler(t) {
    const m = [];
    ((t.etikSonuc || {}).isaretliIfadeler || []).forEach(p => { if (p && String(t.metin).indexOf(p) >= 0 && m.indexOf(p) < 0) m.push(p); });
    SN.scan(t.metin).forEach(k => { if (m.indexOf(k.ifade) < 0) m.push(k.ifade); });
    return m;
  }
  function duzenlenebilir(t) {
    if (t.durum === 'yayinlandi' || t.durum === 'onaylandi') return 'Onaylı ya da yayınlanmış metin değiştirilmez.';
    if (t.hekimDuzeltmesi && t.durum === 'hekimde') return 'Hekim bu metinde düzeltme yaptı; değişiklik için hekime sorulur.';
    return '';
  }

  function kuyrukCiz(el) {
    const x = X(), T = SN.state.taslaklar;
    T.forEach(meta);
    const bekleyen = T.filter(t => t.durum !== 'onaylandi' && t.durum !== 'yayinlandi').length;
    const hafta = T.filter(t => meta(t).onayTs && Date.now() - meta(t).onayTs <= 7 * DAY && (t.durum === 'onaylandi' || t.durum === 'yayinlandi')).length;
    const sureler = T.filter(t => meta(t).onayTs).map(t => (meta(t).onayTs - meta(t).olusturma) / DAY);
    const ort = sureler.length ? (sureler.reduce((a, b) => a + b, 0) / sureler.length) : null;
    if (!x.sekme || !KOLONLAR.some(k => k[0] === x.sekme)) x.sekme = KOLONLAR[0][0];
    el.innerHTML =
      '<div class="vhead"><div><h1 class="h1">İçerik kuyruğu</h1><p class="sub">Taslakların etik, hukuk ve hekim onayındaki yolculuğu. Karta tıklayarak ayrıntıya ve eylemlere geçin.</p></div>' +
      '<button class="btn primary" id="kqYukle">İçerik yükle</button></div>' +
      '<div class="ek-kpis k3"><div class="ek-kpi"><b>' + bekleyen + '</b><span>Bekleyen taslak</span></div>' +
      '<div class="ek-kpi"><b>' + hafta + '</b><span>Bu hafta onaylanan</span></div>' +
      '<div class="ek-kpi"><b>' + (ort == null ? '—' : ort.toFixed(1).replace('.', ',') + ' gün') + '</b><span>Ortalama onay süresi</span></div></div>' +
      '<div class="ek-tabs" role="tablist" aria-label="Durum">' + KOLONLAR.map(k => '<button class="btn' + (x.sekme === k[0] ? ' primary' : '') + '" role="tab" aria-selected="' + (x.sekme === k[0]) + '" data-sek="' + k[0] + '">' + k[1] + ' (' + T.filter(t => t.durum === k[0]).length + ')</button>').join('') + '</div>' +
      '<div class="ek-kb">' + KOLONLAR.map(k => {
        const liste = T.filter(t => t.durum === k[0]).sort((a, b) => meta(a).baslangic - meta(b).baslangic);
        return '<section class="ek-kc' + (x.sekme === k[0] ? ' on' : '') + '" data-kol="' + k[0] + '" aria-label="' + k[1] + '"><div class="ek-kh"><span>' + k[1] + '</span><span class="chip">' + liste.length + '</span></div>' +
          (liste.length ? liste.map(t => {
            const g = gunSayi(meta(t).baslangic);
            return '<button class="ek-card" data-id="' + E(t.id) + '"><b>' + E(t.baslik) + '</b><span class="small">' + E(hekimAdi(t.hekimId || 'h1')) + '</span><span class="muted small">' + E(t.hedefAlan || '') + '</span><span class="row" style="gap:6px"><span class="chip' + (g >= 3 && k[0] !== 'yayinlandi' && k[0] !== 'onaylandi' ? ' warn' : '') + '">' + gunYaz(g) + '</span>' + (t.durum === 'iade' ? '<span class="chip bad">İade</span>' : '') + '</span></button>';
          }).join('') : '<p class="muted small" style="padding:6px 4px">Bu durumda taslak yok.</p>') + '</section>';
      }).join('') + '</div>';

    el.querySelector('#kqYukle').addEventListener('click', () => yukleModal());
    el.querySelectorAll('[data-sek]').forEach(b => b.addEventListener('click', () => {
      x.sekme = b.dataset.sek; SN.save();
      el.querySelectorAll('[data-sek]').forEach(k => { const on = k === b; k.classList.toggle('primary', on); k.setAttribute('aria-selected', on); });
      el.querySelectorAll('.ek-kc').forEach(c => c.classList.toggle('on', c.dataset.kol === x.sekme));
    }));
    el.querySelectorAll('.ek-card').forEach(b => b.addEventListener('click', () => taslakModal(b.dataset.id)));
  }

  function gerekce(t) {
    const m = meta(t);
    return t.iadeGerekce || t.iadeNotu || t.hekimNotu || m.iadeGerekce || '';
  }

  function taslakModal(id, mod) {
    const t = SN.state.taslaklar.find(k => k.id === id);
    if (!t) return;
    const m = meta(t), h = SN.hekim(t.hekimId || 'h1') || {};
    const es = t.etikSonuc || {}, isr = isaretler(t), kilit = duzenlenebilir(t);
    const kartlar = SN.scan(t.metin);
    const kamu = h.kurumTuru === 'devlet' && h.kurum && String(t.metin).indexOf(h.kurum) >= 0;
    const duz = mod === 'duzenle';
    const g = gerekce(t);
    const sol =
      (duz
        ? '<div class="field"><label for="tmMetin">Metin (ekip düzeltmesi)</label><textarea id="tmMetin" style="min-height:260px">' + E(t.metin) + '</textarea></div><div id="tmTara"></div>'
        : '<div class="prose">' + SN.mark(t.metin, isr, 'bad') + '</div>');
    const sag =
      '<div class="panel"><div class="h3">Etik sonuç</div><div>' + (KARAR[es.karar] ? kararChip(t) : '<span class="chip">Denetim sürüyor</span>') + '</div>' +
      '<p class="small">' + E(es.not || 'Henüz not yok.') + '</p><p class="note">Bu bir öneridir; karar hukuk ve hekim onayındadır.</p>' +
      (kartlar.length ? '<div class="list">' + kartlar.map(k => '<div class="it" style="padding:8px 0"><span class="dot warn"></span><div class="grow small"><b>' + E(k.kart.ad) + '</b> · <mark class="warn">' + E(k.ifade) + '</mark><div class="muted">' + E(k.kart.dayanak || '') + '</div></div></div>').join('') + '</div>' : '') + '</div>' +
      ((t.kaynaklar || []).length ? '<div class="panel"><div class="h3">Kaynaklar</div><ul class="small" style="margin:0;padding-left:18px">' + t.kaynaklar.map(k => '<li>' + E(k) + '</li>').join('') + '</ul></div>' : '') +
      (t.hekimDuzeltmesi ? '<div class="panel"><div class="h3">Hekim düzeltmesi</div><div class="small">' + SN.diff(t.hekimDuzeltmesi.once, t.hekimDuzeltmesi.sonra) + '</div><p class="note">Öğrenilen: ' + E(t.hekimDuzeltmesi.ogrenilen || '') + '</p></div>' : '') +
      '<div class="panel"><div class="h3">Geçmiş</div><div class="ek-hist">' + m.gecmis.map(a => '<div><div class="note">' + E(a.t) + ' · ' + E(a.kim) + '</div><div>' + E(a.eylem) + (a.detay ? ' · ' + E(a.detay) : '') + '</div>' + (a.once != null ? '<details><summary class="small">Değişikliği gör</summary><div class="small">' + SN.diff(a.once, a.sonra) + '</div></details>' : '') + '</div>').join('') + '</div></div>';

    let eylem = '';
    if (duz) {
      eylem = '<button class="btn primary" id="tmKaydet">Kaydet ve etik denetime gönder</button><button class="btn ghost" id="tmVazgec">Vazgeç</button>';
    } else {
      if (!kilit) eylem += '<button class="btn" id="tmDuz">Metni düzenle</button>';
      if (t.durum === 'etik-ajanda') eylem += '<button class="btn primary" id="tmHukuk">Hukuka gönder</button>';
      if (t.durum === 'hukukta') eylem += '<span class="muted small">Hukuk danışmanının kararı bekleniyor.</span>';
      if (t.durum === 'hekimde') eylem += '<button class="btn primary" id="tmHat">Hekime hatırlatma gönder</button>';
      if (t.durum === 'iade') eylem += '<button class="btn primary" id="tmYeniden">Yeniden yaz</button>';
      if (t.durum === 'onaylandi') eylem += '<button class="btn primary" id="tmYayin">Yayınlandı olarak işaretle</button>';
    }
    const box = SN.modal(
      '<div class="mhead"><div><h2 class="h2">' + E(t.baslik) + '</h2><div class="row" style="margin-top:6px">' + SN.durumChip(t.durum) + '<span class="chip">' + E(t.kanal || '') + '</span><span class="muted small">' + E(h.ad || '') + ' · ' + E(t.hedefAlan || '') + ' · ' + gunYaz(gunSayi(m.baslangic)) + ' bu durumda</span></div></div><button class="btn ghost" data-close>Kapat</button></div>' +
      (t.durum === 'iade' ? '<div class="panel orange"><div class="h3">Hekimin gerekçesi</div><p>' + (g ? SN.nl2br(g) : 'Hekim yazılı gerekçe bırakmadı; metni gözden geçirip yeniden yazın.') + '</p></div>' : '') +
      (kamu ? '<div class="seal">Kamu hekimi ve metinde kurum adı geçiyor: yayın öncesi kurum izni gerekir.' + (m.kurumIzni ? ' İzin kaydedildi.' : '') + '</div>' : '') +
      (kilit && !duz ? '<p class="note">' + E(kilit) + '</p>' : '') +
      '<div class="split"><div class="panel">' + sol + '</div><div style="display:flex;flex-direction:column;gap:12px">' + sag + '</div></div>' +
      (kamu && !m.kurumIzni && !duz ? '<label class="check"><input type="checkbox" id="tmIzin"><span>Kurumdan yayın izni alındı</span></label>' : '') +
      '<div class="row" id="tmEylem">' + eylem + '</div>', { wide: true });

    const q = s => box.querySelector(s);
    const bag = (s, f) => { const e = q(s); if (e) e.addEventListener('click', f); };
    const izin = q('#tmIzin');
    if (izin) izin.addEventListener('change', () => { m.kurumIzni = izin.checked; SN.save(); });

    if (duz) {
      const ta = q('#tmMetin'), tara = q('#tmTara');
      const g1 = () => { tara.innerHTML = taramaHtml(ta.value); };
      ta.addEventListener('input', g1); g1();
      bag('#tmVazgec', () => taslakModal(id));
      bag('#tmKaydet', () => {
        const yeni = ta.value.trim();
        if (!yeni) { SN.toast('Metin boş olamaz'); return; }
        if (/\b\d{11}\b/.test(yeni)) { SN.toast('Kimlik numarası benzeri sayı var; kaldırın'); return; }
        if (yeni === String(t.metin).trim()) { SN.toast('Metinde değişiklik yok'); return; }
        const once = t.metin;
        t.metin = yeni; t.etikSonuc = etikOn(yeni);
        setDurum(t, 'etik-ajanda', 'Ekip düzeltmesi yapıldı', 'etik denetime gönderildi', { once: once, sonra: yeni });
        SN.toast('Düzeltme kaydedildi; yeniden etik denetimde'); SN.closeModal(); yenile();
      });
      return;
    }
    bag('#tmDuz', () => taslakModal(id, 'duzenle'));
    bag('#tmHukuk', () => {
      if (isaretler(t).length) { SN.toast('İşaretli ifadeler metinde duruyor; önce metni düzeltin'); return; }
      if (kamu && !m.kurumIzni) { SN.toast('Kamu hekimi: kurum izni kutusunu işaretleyin'); return; }
      setDurum(t, 'hukukta', 'Hukuka gönderildi', t.baslik);
      SN.toast('Taslak hukuk onayına gönderildi'); SN.closeModal(); yenile();
    });
    bag('#tmHat', () => {
      const x = X();
      x.bildirimler.unshift({ hekimId: t.hekimId || 'h1', taslakId: t.id, t: SN.now(), metin: '“' + t.baslik + '” onayınızı bekliyor.' });
      m.gecmis.unshift({ t: SN.now(), kim: SN.kisi(), eylem: 'Hekime hatırlatma gönderildi' });
      setSon(t.hekimId || 'h1', 'Onay hatırlatması gönderildi');
      SN.log(SN.kisi(), 'Hekime hatırlatma gönderildi', h.ad + ' · ' + t.baslik);
      SN.toast('Hatırlatma ' + (h.ad || 'hekime') + ' gönderildi'); SN.closeModal(); yenile();
    });
    bag('#tmYayin', () => {
      setDurum(t, 'yayinlandi', 'Yayınlandı olarak işaretlendi', 'LinkedIn');
      SN.toast('Yayınlandı olarak işaretlendi'); SN.closeModal(); yenile();
    });
    bag('#tmYeniden', async () => {
      const alan = q('#tmEylem');
      alan.innerHTML = '<span class="spin" aria-hidden="true"></span><span role="status">Taslak hekimin gerekçesine göre yeniden yazılıyor…</span>';
      await SN.wait(3500);
      if (!box.isConnected) return;
      let govde = String(t.metin);
      isr.forEach(p => { govde = govde.split(p).join(''); });
      govde = govde.replace(/[ \t]{2,}/g, ' ').replace(/ +([.,;!?])/g, '$1');
      const giris = 'Bu konuda sık sorulan bir soruyla başlayayım. Aşağıda yazdıklarım genel bilgilendirmedir; her çocuğun durumu ayrı değerlendirilir.\n\n';
      const once = t.metin;
      t.metin = giris + govde.trim();
      t.etikSonuc = etikOn(t.metin);
      setDurum(t, 'etik-ajanda', 'Taslak yeniden yazıldı', g ? 'gerekçe: ' + g.slice(0, 80) : 'hekim gerekçesi yok', { once: once, sonra: t.metin });
      SN.toast('Yeni taslak etik denetime gönderildi'); SN.closeModal(); yenile();
    });
  }

  function yukleModal() {
    const H = SN.state.hekimler;
    const box = SN.modal(
      '<div class="mhead"><div><h2 class="h2">İçerik yükle</h2><p class="muted small">Ekibin yazdığı metin etik denetimden başlayarak aynı onay yolundan geçer.</p></div><button class="btn ghost" data-close>Kapat</button></div>' +
      '<div class="grid2"><div class="field"><label for="ykHek">Hekim</label><select class="in" id="ykHek">' + H.map(h => '<option value="' + E(h.id) + '">' + E(h.ad) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="ykAlan">Hedef alan</label><input type="text" id="ykAlan" autocomplete="off" placeholder="Örn. Erken ergenlik"></div></div>' +
      '<div class="field"><label for="ykBas">Başlık</label><input type="text" id="ykBas" autocomplete="off"></div>' +
      '<div class="field"><label for="ykMetin">Metin</label><textarea id="ykMetin" style="min-height:190px" placeholder="LinkedIn gönderisinin tam metni"></textarea></div>' +
      '<div><div class="h3" style="margin-bottom:6px">Ön tarama</div><div id="ykTara" aria-live="polite"></div></div>' +
      '<div id="ykKamu"></div>' +
      '<p class="note" id="ykHata" role="alert" style="color:var(--red)"></p>' +
      '<div class="row"><button class="btn primary" id="ykKaydet">Etik denetime gönder</button><button class="btn ghost" data-close>Vazgeç</button></div>');
    const q = s => box.querySelector(s);
    const ta = q('#ykMetin'), hek = q('#ykHek');
    const g1 = () => { q('#ykTara').innerHTML = taramaHtml(ta.value); };
    const kamuYaz = () => {
      const h = H.find(k => k.id === hek.value);
      q('#ykKamu').innerHTML = h && h.kurumTuru === 'devlet' ? '<label class="check"><input type="checkbox" id="ykIzin"><span>Kurum adı geçiyorsa kurum yayın izni alındı (kamu hekimi)</span></label>' : '';
    };
    ta.addEventListener('input', g1); hek.addEventListener('change', kamuYaz); g1(); kamuYaz();
    q('#ykKaydet').addEventListener('click', () => {
      const hata = q('#ykHata'), bas = q('#ykBas').value.trim(), metin = ta.value.trim(), alan = q('#ykAlan').value.trim();
      if (!bas || !metin) { hata.textContent = 'Başlık ve metin gerekli.'; return; }
      if (/\b\d{11}\b/.test(metin)) { hata.textContent = 'Kimlik numarası benzeri sayı var; hasta verisi içeren metin yüklenemez.'; return; }
      const h = H.find(k => k.id === hek.value) || H[0];
      if (!h) { hata.textContent = 'Önce bir hekim ekleyin.'; return; }
      const izinKutu = q('#ykIzin');
      if (izinKutu && !izinKutu.checked && h.kurum && metin.indexOf(h.kurum) >= 0) { hata.textContent = 'Metinde kurum adı geçiyor; kamu hekimi için kurum izni gerekli.'; return; }
      let n = SN.state.taslaklar.length + 1, id = 'E' + n;
      while (SN.state.taslaklar.some(k => k.id === id)) { n++; id = 'E' + n; }
      const hits = SN.scan(metin).length;
      const t = { id: id, baslik: bas, kanal: 'LinkedIn', hedefAlan: alan || 'Genel', tur: 'bilgilendirme', metin: metin, kaynaklar: [], durum: 'etik-ajanda', etikSonuc: etikOn(metin), hekimDuzeltmesi: null, hekimId: h.id, yazar: 'ekip' };
      SN.state.taslaklar.push(t);
      X().meta[id] = { olusturma: Date.now(), baslangic: Date.now(), durum: 'etik-ajanda', gecmis: [{ t: SN.now(), kim: SN.kisi(), eylem: 'İçerik yüklendi', detay: hits ? 'ön taramada ' + hits + ' eşleşme' : 'ön tarama temiz' }], kurumIzni: !!(izinKutu && izinKutu.checked) };
      setSon(h.id, 'Yeni içerik yüklendi');
      SN.log(SN.kisi(), 'İçerik yüklendi', h.ad + ' · ' + bas + (hits ? ' · ön taramada ' + hits + ' eşleşme' : ''));
      SN.closeModal(); SN.toast('İçerik etik denetime gönderildi');
      SN.save(); SN.render();
    });
  }

  SN.register('kuyruk', {
    title: 'İçerik kuyruğu', short: 'Kuyruk', roles: ['ekip'], order: 30, icon: 'kuyruk',
    badge: function () { return SN.state.taslaklar.filter(t => t.durum === 'iade').length; },
    render: function (el) { kuyrukCiz(el); }
  });
})();
