/* Hekim: Tanıma (tanıtım dosyası, sohbet, dosyalar) ve Dijital ikiz ekranları.
   Kalıcı alan: state.x_tanima. Zamanlayıcılar her çizimde sıfırlanır; DOM'dan kopan ekrana yazılmaz. */
(function () {
  'use strict';
  const SN = window.SN;
  if (!SN) return;
  const esc = SN.esc;

  if (!document.getElementById('css-hekim-tanima')) {
    const st = document.createElement('style');
    st.id = 'css-hekim-tanima';
    st.textContent = [
      '.steps button.tn-sb{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:5px;min-height:42px;padding:0 6px;font:inherit;color:inherit;border-radius:999px}',
      '.steps button.tn-sb:focus-visible{outline:2px solid var(--blue);outline-offset:2px}',
      '.steps span:has(.tn-sb){padding:0 6px}',
      '.tn-code{background:var(--surface2);border:1px solid var(--line);border-radius:10px;padding:12px;font-size:13.5px;line-height:1.55;white-space:pre-wrap;max-height:210px;overflow:auto;overflow-wrap:anywhere}',
      '.tn-drop{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:16px 14px;min-height:88px;border:1.5px dashed var(--line);border-radius:12px;background:var(--surface2);text-align:center;cursor:pointer;position:relative;color:var(--soft);font-size:14px}',
      '.tn-drop b{color:var(--ink)}',
      '.tn-drop:hover,.tn-drop.on{border-color:var(--blue);background:var(--blueBg)}',
      '.tn-drop:focus-within{outline:2px solid var(--blue);outline-offset:2px}',
      '.tn-drop input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}',
      '.tn-link{all:unset;cursor:pointer;color:var(--blueInk);text-decoration:underline;font-size:14px;font-weight:500;min-height:42px;display:inline-flex;align-items:center;box-sizing:border-box}',
      '.tn-link:focus-visible{outline:2px solid var(--blue);outline-offset:2px}',
      '.tn-sm{min-height:42px;padding:6px 12px}',
      '.tn-sm[aria-pressed=true]{background:var(--blueBg);border-color:transparent;color:var(--blueInk)}',
      '.tn-thread{display:flex;flex-direction:column;gap:10px}',
      '.tn-msg{display:flex}.tn-msg.me{justify-content:flex-end}',
      '.tn-b{max-width:92%;padding:10px 13px;border-radius:14px;font-size:15px;line-height:1.5;overflow-wrap:anywhere}',
      '.tn-b.sys{background:var(--surface2);border:1px solid var(--line);border-top-left-radius:4px}',
      '.tn-b.me{background:var(--blueBg);border-top-right-radius:4px}',
      '.tn-b.skip{color:var(--soft);font-style:italic;border:1px dashed var(--line)}',
      '.tn-add{align-self:flex-start;max-width:92%;font-size:13px;color:var(--green);background:var(--greenBg);border-radius:10px;padding:6px 10px;overflow-wrap:anywhere}',
      '.tn-sug{display:block;width:100%;text-align:left;font:14px/1.5 Inter,sans-serif;color:var(--ink);background:var(--surface);border:1px dashed var(--blue);border-radius:12px;padding:10px 12px;cursor:pointer;min-height:44px;overflow-wrap:anywhere}',
      '.tn-sug:hover{background:var(--blueBg)}',
      '.tn-sug:focus-visible{outline:2px solid var(--blue);outline-offset:2px}',
      '.tn-typing{display:flex;gap:8px;align-items:center;color:var(--soft);font-size:14px;padding:6px 2px}',
      '.tn-warn{font-size:13.5px;color:var(--red);background:var(--redBg);border-radius:10px;padding:8px 10px;overflow-wrap:anywhere}',
      '.tn-it{flex-wrap:wrap}.tn-it>.grow{flex:1 1 220px;min-width:0}',
      '.tn-q{font-style:italic;color:var(--soft);overflow-wrap:anywhere}',
      '.tn-icbtn{min-width:42px;min-height:42px;padding:0;justify-content:center}',
      '.tn-num{width:28px;height:28px;font-size:13px}',
      '.tn-out{min-height:24px}',
      '.tn-req{display:flex;gap:8px;align-items:flex-start;font-size:14px}',
      '.tn-prof li{margin:0 0 6px;overflow-wrap:anywhere}',
      '.tn-prof{margin:0;padding-left:18px}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ---------- durum ---------- */
  function T() { return SN.D.tanima || {}; }
  function X() {
    const s = SN.state;
    s.x_tanima = s.x_tanima || {};
    const x = s.x_tanima;
    if (!x.sec) x.sec = 'md';
    x.mdDogru = x.mdDogru || {};
    x.mdDuzeltme = x.mdDuzeltme || {};
    x.gozden = x.gozden || {};
    if (!x.sira) x.sira = null;
    return x;
  }
  function A() {
    const a = SN.state.akis;
    a.yanitlar = a.yanitlar || {};
    a.dosyalar = a.dosyalar || [];
    if (typeof a.sohbet !== 'number') a.sohbet = 0;
    return a;
  }
  function qs() { return T().sohbet || []; }
  function normalize() {
    const a = A(), q = qs();
    while (a.sohbet < q.length && a.yanitlar[q[a.sohbet].id] !== undefined) a.sohbet++;
  }
  function yanitSayisi() {
    const a = A();
    return qs().filter(q => a.yanitlar[q.id] !== undefined).length;
  }
  function hesap() {
    const a = A(), n = qs().length, ans = yanitSayisi();
    const yarim = Math.ceil(n / 2);
    const mdDone = !!a.md, chatDone = ans >= yarim, fileDone = a.dosyalar.length >= 1;
    const kalan = a.ikiz ? 0 : (mdDone ? 0 : 1) + (chatDone ? 0 : 1) + (fileDone ? 0 : 1);
    const dk = (mdDone ? 0 : 4) + (chatDone && a.sohbet >= n ? 0 : Math.ceil(Math.max(0, n - a.sohbet) * 0.7)) + (fileDone ? 0 : 2);
    return { n: n, ans: ans, yarim: yarim, mdDone: mdDone, chatDone: chatDone, fileDone: fileDone, kalan: kalan, dakika: dk };
  }
  function badgeGuncelle() {
    const a = document.querySelector('#nav a[href="#tanima"]');
    if (!a) return;
    let c = a.querySelector('.cnt');
    const n = hesap().kalan;
    if (n > 0) {
      if (!c) { c = document.createElement('span'); c.className = 'cnt'; a.appendChild(c); }
      c.textContent = n;
    } else if (c) c.remove();
  }

  /* ---------- zamanlayıcılar ---------- */
  let epoch = 0, timers = [], ivs = [], run = {};
  function resetTimers() {
    epoch++;
    timers.forEach(clearTimeout);
    ivs.forEach(clearInterval);
    timers = []; ivs = [];
    run = { md: null, mdUyari: '', dosyaUyari: '', pending: [], typing: null, hedef: null, ikiz: false, deneme: false };
  }
  function clock(el) {
    const my = epoch;
    const ok = () => my === epoch && el.isConnected;
    return {
      ok: ok,
      after: function (ms, fn) { const id = setTimeout(() => { if (ok()) fn(); }, ms); timers.push(id); return id; },
      every: function (ms, fn) { const id = setInterval(() => { if (!ok()) { clearInterval(id); return; } fn(id); }, ms); ivs.push(id); return id; }
    };
  }

  /* ---------- yardımcılar ---------- */
  const CHECK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:14px;height:14px"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const RISK = [/\b\d{11}\b/, /\b\d{1,3}\s*yaşında(ki)?\s+(bir\s+)?(hasta|kız|erkek|çocuk|bebek)/i, /hasta(nın|mın)?\s+(adı|ismi)/i, /\b(protokol|dosya)\s*(no|numarası)\b/i, /\bT\.?C\.?\s*(kimlik|no)/i];
  function hastaRiski(t) {
    t = String(t || '');
    for (let i = 0; i < RISK.length; i++) { const m = RISK[i].exec(t); if (m) return m[0]; }
    return '';
  }
  function fmtBoyut(b) {
    b = Number(b) || 0;
    if (b < 1024) return b + ' B';
    if (b < 1048576) return Math.round(b / 1024) + ' KB';
    return (b / 1048576).toFixed(1).replace('.', ',') + ' MB';
  }
  function metinDosyasi(f) { return /\.(md|markdown|txt)$/i.test(f.name) || /^text\//.test(f.type || ''); }
  function readText(f) {
    return new Promise(function (res) {
      try {
        const r = new FileReader();
        r.onload = function () { res(String(r.result || '')); };
        r.onerror = function () { res(''); };
        r.readAsText(f.slice(0, 200000));
      } catch (e) { res(''); }
    });
  }
  function kopyala(text, box) {
    function sec() {
      try {
        const r = document.createRange(); r.selectNodeContents(box);
        const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        SN.toast(ok ? 'Yönerge kopyalandı.' : 'Metin seçildi; kopyalamak için basılı tutup Kopyala deyin.');
      } catch (e) { SN.toast('Metni elle seçip kopyalayın.'); }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { SN.toast('Yönerge kopyalandı.'); }, sec);
        return;
      }
    } catch (e) { /* aşağıda seçilir */ }
    sec();
  }
  function bindDrop(zone, onFiles) {
    const inp = zone.querySelector('input[type=file]');
    inp.addEventListener('change', function () { const fl = Array.prototype.slice.call(inp.files || []); inp.value = ''; if (fl.length) onFiles(fl); });
    ['dragenter', 'dragover'].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add('on'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.remove('on'); }); });
    zone.addEventListener('drop', function (e) {
      const fl = Array.prototype.slice.call((e.dataTransfer && e.dataTransfer.files) || []);
      if (fl.length) onFiles(fl);
    });
  }
  function ornekParagraf(alan) {
    const tl = T().taslaklar || [];
    let t = tl.find(function (x) { return x.hedefAlan === alan; }) || tl[0];
    if (!t) {
      const u = ((T().ikiz || {}).uslup || []).map(function (x) { return x.ornek; }).filter(Boolean);
      return u.join(' ');
    }
    const ps = String(t.metin || '').split(/\n\s*\n/).filter(function (p) { return p.trim(); });
    let p = (ps[1] || ps[0] || '').trim();
    if (p.length > 460) {
      const cut = p.slice(0, 460), i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '));
      p = i > 120 ? cut.slice(0, i + 1) : cut.replace(/\s+\S*$/, '') + '…';
    }
    return p;
  }

  /* =====================================================================
     Rota: tanima
     ===================================================================== */
  function renderTanima(el) {
    resetTimers();
    const ck = clock(el);
    const x = X(), a = A();
    normalize();
    SN.save();

    el.innerHTML =
      '<div class="vhead"><div><h1 class="h1">Tanıma</h1><div class="sub">Sizi üç kısa adımda tanıyoruz. Yarıda bırakabilirsiniz; kaldığınız yerden devam edersiniz.</div></div></div>' +
      '<div class="panel" id="tn-prog"></div>' +
      '<div id="tn-body"></div>' +
      '<div class="panel" id="tn-cta"></div>';
    const q = function (s) { return el.querySelector(s); };

    /* ----- ilerleme ----- */
    function drawProgress() {
      const h = hesap();
      const defs = [['md', '1. Tanıtım dosyası', h.mdDone], ['sohbet', '2. Sohbet', h.chatDone], ['dosya', '3. Dosyalar', h.fileDone]];
      const box = q('#tn-prog'); if (!box) return;
      box.innerHTML = '<div class="row between"><div class="steps" role="group" aria-label="Tanıma adımları">' +
        defs.map(function (d) {
          const cur = x.sec === d[0];
          return '<span class="' + (cur ? 'now' : (d[2] ? 'done' : '')) + '"><button type="button" class="tn-sb" data-sec="' + d[0] + '"' + (cur ? ' aria-current="step"' : '') + ' aria-label="' + esc(d[1] + (d[2] ? ' (tamam)' : '')) + '">' + (d[2] ? CHECK : '') + esc(d[1]) + '</button></span>';
        }).join('') + '</div>' +
        '<span class="small muted" role="status">' + (h.dakika > 0 && !a.ikiz ? 'Yaklaşık ' + h.dakika + ' dakika kaldı' : (h.kalan === 0 ? 'Tanıma tamamlandı' : 'Birkaç adım kaldı')) + '</span></div>';
      box.querySelectorAll('[data-sec]').forEach(function (b) {
        b.addEventListener('click', function () { x.sec = b.dataset.sec; SN.save(); drawProgress(); drawBody(); });
      });
    }
    function drawAll() { drawProgress(); drawBody(); drawCta(); badgeGuncelle(); }

    /* ----- gövde ----- */
    function drawBody() {
      if (x.sec === 'sohbet') bodySohbet();
      else if (x.sec === 'dosya') bodyDosya();
      else bodyMd();
    }

    /* ===== 1. Tanıtım dosyası ===== */
    function bodyMd() {
      const body = q('#tn-body'); if (!body) return;
      const yon = T().mdYonergesi || '';
      const md = x.md || null;
      let h = '<div class="panel"><h2 class="h2">Tanıtım dosyanızı hazırlayın</h2>' +
        '<p class="muted">Kullandığınız yapay zekâ aracına bu yönergeyi yapıştırın, ürettiği dosyayı buraya yükleyin. Yaklaşık 5 dakika sürer.</p>' +
        '<div class="tn-code" id="tn-yon" tabindex="0" role="region" aria-label="Yapay zekâ aracına yapıştırılacak yönerge">' + esc(yon) + '</div>' +
        '<div class="row"><button type="button" class="btn primary" id="tn-copy">Yönergeyi kopyala</button><span class="note">Hasta bilgisi içermemesi yönergede istenmiştir.</span></div></div>';

      h += '<div class="panel"><h2 class="h2">Dosyanız</h2>';
      if (run.md) {
        h += '<div class="row" role="status"><span class="spin"></span><span>«' + esc(run.md.ad) + '» okunuyor…</span></div><div class="note">Başlıklar, üslup işaretleri ve hasta verisi taraması yapılıyor.</div>';
      } else if (md && md.kaynak === 'yok') {
        h += '<div class="seal">Dosya yüklemeden, sorularla ilerleyeceğiz. Sohbet adımına geçebilirsiniz.</div>' +
          '<div class="row"><button type="button" class="btn" id="tn-mdgeri">Dosya yüklemek istiyorum</button><button type="button" class="btn primary" id="tn-gosohbet">Sohbete geç</button></div>';
      } else if (md) {
        h += '<div class="row between"><div><b>' + esc(md.ad) + '</b> <span class="muted small">· ' + esc(fmtBoyut(md.boyut)) + '</span></div><span class="chip ok">Okundu</span></div>' +
          '<div class="tn-code" aria-label="Dosyanın ilk satırları">' + esc((md.satirlar || []).join('\n')) + '</div>' +
          '<div class="row"><button type="button" class="btn ghost" id="tn-mdgeri">Dosyayı değiştir</button></div>';
      } else {
        h += '<div class="tn-drop" id="tn-mddrop"><input type="file" accept=".md,.markdown,.txt,text/plain,text/markdown" aria-label="Tanıtım dosyası seçin (.md ya da .txt)"><b>Dosya seçin ya da buraya bırakın</b><span>.md veya .txt</span></div>' +
          '<div class="row between"><button type="button" class="tn-link" id="tn-ornek">Hazır dosyayı yükle</button><button type="button" class="btn" id="tn-yok">Dosyam yok, sorularla ilerleyeceğim</button></div>';
        if (run.mdUyari) h += '<div class="tn-warn" role="alert">Dosyada hasta bilgisi olabilecek bir ifade bulduk: «' + esc(run.mdUyari) + '». Yükleme durduruldu. İfadeyi çıkarıp dosyayı yeniden yükleyin.</div>';
      }
      h += '</div>';

      if (md && md.kaynak !== 'yok' && !run.md) {
        const oz = T().mdOzeti || [];
        h += '<div class="panel"><h2 class="h2">Dosyanızdan anladıklarımız</h2><p class="muted small">Yanlış ya da eksik bir satır varsa düzeltin; düzeltmeniz profilinize işlenir.</p><div class="list">' +
          (oz.length ? oz.map(function (r, i) {
            const d = x.mdDogru[i];
            return '<div class="it tn-it"><div class="grow"><div class="small muted">' + esc(r.alan) + '</div><div>' + esc(r.deger) + '</div>' +
              (d === 'duzelt' && x.mdDuzeltme[i] ? '<div class="small" style="margin-top:4px"><span class="chip warn">Düzeltmeniz</span> ' + esc(x.mdDuzeltme[i]) + '</div>' : '') + '</div>' +
              '<div class="row"><button type="button" class="btn tn-sm" data-d="' + i + '" aria-pressed="' + (d === 'dogru') + '">Doğru</button>' +
              '<button type="button" class="btn tn-sm" data-f="' + i + '" aria-pressed="' + (d === 'duzelt') + '">Düzelt</button></div></div>';
          }).join('') : '<div class="empty">Özet çıkarılamadı. Sohbet adımında bilgilerinizi sorularla tamamlayacağız.</div>') +
          '</div></div>';
      }
      body.innerHTML = h;

      const cp = body.querySelector('#tn-copy');
      if (cp) cp.addEventListener('click', function () { kopyala(yon, body.querySelector('#tn-yon')); });
      const dz = body.querySelector('#tn-mddrop');
      if (dz) bindDrop(dz, function (fl) { mdDosya(fl[0]); });
      const or = body.querySelector('#tn-ornek');
      if (or) or.addEventListener('click', function () {
        const t = T().ornekMdDosyasi || '';
        mdBaslat('ornek', 'tanitim-dosyasi.md', new Blob([t]).size, t, false);
      });
      const yk = body.querySelector('#tn-yok');
      if (yk) yk.addEventListener('click', function () {
        x.md = { kaynak: 'yok', ad: '', boyut: 0, satirlar: [] };
        a.md = true; SN.save();
        SN.log(SN.kisi(), 'Tanıtım dosyası yok', 'Sorularla ilerlenecek');
        SN.toast('Sorularla ilerleyeceğiz.');
        drawAll();
      });
      const gb = body.querySelector('#tn-mdgeri');
      if (gb) gb.addEventListener('click', function () { x.md = null; a.md = false; x.mdDogru = {}; x.mdDuzeltme = {}; SN.save(); drawAll(); });
      const gs = body.querySelector('#tn-gosohbet');
      if (gs) gs.addEventListener('click', function () { x.sec = 'sohbet'; SN.save(); drawProgress(); drawBody(); });
      body.querySelectorAll('[data-d]').forEach(function (b) {
        b.addEventListener('click', function () {
          x.mdDogru[b.dataset.d] = 'dogru'; delete x.mdDuzeltme[b.dataset.d]; SN.save();
          const r = (T().mdOzeti || [])[b.dataset.d];
          SN.log(SN.kisi(), 'Dosya özeti onaylandı', r ? r.alan : '');
          bodyMd();
        });
      });
      body.querySelectorAll('[data-f]').forEach(function (b) {
        b.addEventListener('click', function () { duzeltModal(Number(b.dataset.f)); });
      });
    }
    function duzeltModal(i) {
      const r = (T().mdOzeti || [])[i]; if (!r) return;
      const box = SN.modal('<div class="mhead"><h2 class="h2">' + esc(r.alan) + '</h2><button type="button" class="btn ghost" data-close aria-label="Kapat">Kapat</button></div>' +
        '<p class="muted small">Anladığımız: ' + esc(r.deger) + '</p>' +
        '<div class="field"><label for="tn-dz">Doğrusu nedir?</label><textarea id="tn-dz" rows="3">' + esc(x.mdDuzeltme[i] || '') + '</textarea></div>' +
        '<div class="note">Hasta bilgisi yazmayın.</div><div id="tn-dzw" role="alert"></div>' +
        '<div class="row"><button type="button" class="btn primary" id="tn-dzk">Kaydet</button><button type="button" class="btn ghost" data-close>Vazgeç</button></div>');
      box.querySelector('#tn-dzk').addEventListener('click', function () {
        const v = box.querySelector('#tn-dz').value.trim();
        const w = box.querySelector('#tn-dzw');
        if (!v) { w.innerHTML = '<div class="tn-warn">Doğru bilgiyi yazın.</div>'; return; }
        const rk = hastaRiski(v);
        if (rk) { w.innerHTML = '<div class="tn-warn">Hasta bilgisi olabilecek bir ifade var: «' + esc(rk) + '». Lütfen çıkarın.</div>'; return; }
        x.mdDogru[i] = 'duzelt'; x.mdDuzeltme[i] = v; SN.save();
        SN.log(SN.kisi(), 'Dosya özeti düzeltildi', r.alan + ': ' + v);
        SN.closeModal();
        SN.toast('Düzeltmeniz profilinize işlendi.');
        if (ck.ok() && x.sec === 'md') bodyMd();
      });
    }
    function mdDosya(f) {
      if (!f) return;
      if (!metinDosyasi(f)) { SN.toast('Yalnız .md ya da .txt dosyası yükleyebilirsiniz.'); return; }
      if (f.size > 1048576) { SN.toast('Dosya 1 MB sınırını aşıyor.'); return; }
      readText(f).then(function (t) {
        if (!ck.ok()) return;
        mdBaslat('dosya', f.name, f.size, t, true);
      });
    }
    function mdBaslat(kaynak, ad, boyut, text, tara) {
      if (run.md) return;
      const rk = tara ? hastaRiski(text) : '';
      if (rk) {
        run.mdUyari = rk;
        SN.log(SN.kisi(), 'Yükleme durduruldu', 'Olası hasta verisi: ' + ad);
        bodyMd();
        return;
      }
      run.mdUyari = '';
      run.md = { ad: ad };
      bodyMd();
      ck.after(2400, function () {
        const satirlar = String(text || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 6).map(function (s) { return s.length > 120 ? s.slice(0, 120) + '…' : s; });
        x.md = { kaynak: kaynak, ad: ad, boyut: boyut, satirlar: satirlar };
        x.mdDogru = {}; x.mdDuzeltme = {};
        a.md = true; run.md = null; SN.save();
        SN.log(SN.kisi(), 'Tanıtım dosyası yüklendi', ad + ' · ' + fmtBoyut(boyut));
        SN.toast('Dosyanız okundu.');
        drawAll();
      });
    }

    /* ===== 2. Sohbet ===== */
    function threadHtml() {
      const list = qs(); let out = '';
      list.forEach(function (qq, i) {
        const typingMe = run.typing && run.typing.qid === qq.id;
        if (!(i < a.sohbet || (i === a.sohbet && typingMe))) return;
        const ans = a.yanitlar[qq.id];
        out += '<div class="tn-msg"><div class="tn-b sys">' + esc(qq.soru) + '</div></div>';
        if (ans !== undefined) {
          out += '<div class="tn-msg me"><div class="tn-b me">' + SN.nl2br(ans) + '</div></div>';
          if (!typingMe && qq.cikarim) out += '<div class="tn-add">Profilinize eklendi: ' + esc(qq.cikarim) + '</div>';
        } else out += '<div class="tn-msg me"><div class="tn-b skip">Sonra yanıtlarım</div></div>';
      });
      const h = hesap();
      if (h.ans >= h.yarim && h.n > 0) {
        const al = ((T().ikiz || {}).hedefAlanlar || [])[0];
        const par = ornekParagraf(al ? al.alan : '');
        if (par) out += '<div class="panel blue"><h3 class="h3">Şu ana kadar anladığımla böyle yazardım</h3><p class="prose" style="white-space:normal">' + esc(par) + '</p><div class="note">Yalnız örnektir; yayınlanmaz. Kendinize benzemiyorsa sohbette düzeltin.</div></div>';
      }
      return out;
    }
    function skippedList() {
      const a2 = A();
      return qs().filter(function (qq, i) { return i < a2.sohbet && a2.yanitlar[qq.id] === undefined; });
    }
    function compHtml() {
      const list = qs();
      if (run.typing) return '<div class="tn-typing" role="status"><span class="spin"></span>Selfnova yazıyor…</div>';
      const hedefQ = run.hedef ? list.find(function (z) { return z.id === run.hedef; }) : null;
      const cur = hedefQ || list[a.sohbet];
      const sk = skippedList().filter(function (z) { return !hedefQ || z.id !== hedefQ.id; });
      let h = '';
      if (!cur) {
        h += '<div class="panel blue"><b>Sorularımız bitti, teşekkürler.</b><div class="small muted">Profiliniz yanıtlarınızla güncellendi. Dosyalar adımına geçebilirsiniz.</div></div>';
      } else {
        h += '<div class="tn-msg"><div class="tn-b sys">' + (hedefQ ? '<span class="chip info" style="margin-bottom:6px">Daha önce atladığınız soru</span><br>' : '') + esc(cur.soru) + '</div></div>' +
          '<div class="panel">' +
          (cur.yanit ? '<div class="note" id="tn-sugl">Önerilen yanıt. Dokunarak doldurun, sonra düzenleyebilirsiniz.</div><button type="button" class="tn-sug" id="tn-sug" aria-describedby="tn-sugl">' + esc(cur.yanit) + '</button>' : '') +
          '<div class="field"><label for="tn-ta">Yanıtınız</label><textarea id="tn-ta" rows="4" placeholder="Kendi sözlerinizle yazın"></textarea></div>' +
          '<div class="note">Hasta adı, yaşı, tanısı ya da vaka ayrıntısı yazmayın.</div>' +
          '<div id="tn-warn" role="alert"></div>' +
          '<div class="row"><button type="button" class="btn primary" id="tn-send">Gönder</button><button type="button" class="btn ghost" id="tn-skip">' + (hedefQ ? 'Vazgeç' : 'Sonra yanıtlarım') + '</button></div></div>';
      }
      if (sk.length) {
        h += '<details><summary>Atladığınız sorular (' + sk.length + ')</summary><div class="list">' +
          sk.map(function (z) { return '<div class="it tn-it"><div class="grow small">' + esc(z.soru) + '</div><button type="button" class="btn tn-sm" data-q="' + esc(z.id) + '">Yanıtla</button></div>'; }).join('') + '</div></details>';
      }
      return h;
    }
    function sideHtml() {
      const done = qs().filter(function (qq) { return a.yanitlar[qq.id] !== undefined && qq.cikarim; });
      return '<summary>Profiliniz şimdilik (' + done.length + ')</summary>' +
        (done.length ? '<ul class="tn-prof" style="margin-top:8px">' + done.map(function (qq) { return '<li class="small">' + esc(qq.cikarim) + '</li>'; }).join('') + '</ul>'
          : '<p class="small muted" style="margin-top:8px">Yanıtladıkça profiliniz burada oluşur.</p>');
    }
    function drawThread() { const t = q('#tn-thread'); if (t) t.innerHTML = threadHtml(); }
    function drawSide() { const s = q('#tn-side'); if (s) { s.innerHTML = sideHtml(); } }
    function drawComp() {
      const c = q('#tn-comp'); if (!c) return;
      c.innerHTML = compHtml();
      const list = qs();
      const hedefQ = run.hedef ? list.find(function (z) { return z.id === run.hedef; }) : null;
      const cur = hedefQ || list[a.sohbet];
      const ta = c.querySelector('#tn-ta');
      if (ta && cur) {
        const sug = c.querySelector('#tn-sug');
        if (sug) sug.addEventListener('click', function () { ta.value = cur.yanit || ''; ta.focus(); try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (e) { /* önemsiz */ } });
        const warn = c.querySelector('#tn-warn');
        c.querySelector('#tn-send').addEventListener('click', function () {
          const v = ta.value.trim();
          if (!v) { warn.innerHTML = '<div class="tn-warn">Bir yanıt yazın, öneriyi seçin ya da soruyu atlayın.</div>'; ta.focus(); return; }
          const rk = hastaRiski(v);
          if (rk) { warn.innerHTML = '<div class="tn-warn">Hasta bilgisi olabilecek bir ifade var: «' + esc(rk) + '». Lütfen çıkarıp yeniden gönderin.</div>'; ta.focus(); return; }
          warn.innerHTML = '';
          gonder(cur, v);
        });
        c.querySelector('#tn-skip').addEventListener('click', function () {
          if (hedefQ) { run.hedef = null; drawChat(); return; }
          a.sohbet++; SN.save();
          SN.log(SN.kisi(), 'Soru sonra yanıtlanacak', cur.id);
          drawChat(); drawProgress(); drawCta(); badgeGuncelle();
        });
      }
      c.querySelectorAll('[data-q]').forEach(function (b) {
        b.addEventListener('click', function () { run.hedef = b.dataset.q; drawComp(); const t = c.querySelector('#tn-ta'); if (t) t.focus(); });
      });
    }
    function drawChat() { drawThread(); drawComp(); drawSide(); }
    function gonder(cur, v) {
      a.yanitlar[cur.id] = v; SN.save();
      SN.log(SN.kisi(), 'Sohbet yanıtı', cur.id + ': ' + (v.length > 80 ? v.slice(0, 80) + '…' : v));
      run.typing = { qid: cur.id };
      drawChat();
      scrollSon();
      ck.after(1300, function () {
        run.typing = null; run.hedef = null;
        normalize(); SN.save();
        drawChat(); drawProgress(); drawCta(); badgeGuncelle();
        scrollSon();
      });
    }
    function scrollSon() { try { const c = q('#tn-comp'); if (c && c.scrollIntoView) c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* önemsiz */ } }
    function bodySohbet() {
      const body = q('#tn-body'); if (!body) return;
      body.innerHTML = '<div class="split"><div style="display:flex;flex-direction:column;gap:12px"><div class="panel"><h2 class="h2">Kısa bir sohbet</h2><p class="muted small">Soruları sırayla yanıtlayın. Hazır öneriyi seçip düzenleyebilirsiniz.</p></div>' +
        '<div class="tn-thread" id="tn-thread" aria-live="polite"></div><div class="tn-thread" id="tn-comp"></div></div>' +
        '<details class="panel" id="tn-side"></details></div>';
      const side = q('#tn-side');
      try { if (window.matchMedia('(min-width:821px)').matches) side.setAttribute('open', ''); } catch (e) { /* önemsiz */ }
      drawChat();
    }

    /* ===== 3. Dosyalar ===== */
    function turTahmin(ad) {
      if (/özgeçmiş|ozgecmis|cv/i.test(ad)) return 'Özgeçmiş';
      if (/yay[ıi]n|publication|pubmed/i.test(ad)) return 'Yayın listesi';
      return 'Daha önce yazdığı yazı';
    }
    function dosyaEkle(o, gecikme) {
      if (a.dosyalar.some(function (d) { return d.ad === o.ad; }) || run.pending.some(function (d) { return d.ad === o.ad; })) return;
      const p = { ad: o.ad, boyut: o.boyut, tur: o.tur };
      run.pending.push(p);
      bodyDosya();
      ck.after(gecikme, function () {
        run.pending = run.pending.filter(function (z) { return z !== p; });
        a.dosyalar.push({ ad: o.ad, boyut: o.boyut, tur: o.tur, ozet: o.ozet, ornek: !!o.ornek });
        SN.save();
        SN.log(SN.kisi(), 'Dosya işlendi', o.ad + ' · ' + o.tur);
        SN.toast('«' + o.ad + '» işlendi.');
        drawProgress(); drawCta(); badgeGuncelle();
        if (x.sec === 'dosya') bodyDosya();
      });
    }
    function gercekDosyalar(fl) {
      run.dosyaUyari = '';
      fl.forEach(function (f) {
        if (/^image\//.test(f.type || '') || /\.(jpe?g|png|gif|webp|heic|bmp|tiff?)$/i.test(f.name)) { SN.toast('Görsel yüklenemez; yalnız belge ve metin dosyaları kabul edilir.'); return; }
        if (f.size > 15 * 1048576) { SN.toast('«' + f.name + '» 15 MB sınırını aşıyor.'); return; }
        const bitir = function (text) {
          if (!ck.ok()) return;
          if (text !== null) {
            const rk = hastaRiski(text);
            if (rk) {
              run.dosyaUyari = '«' + f.name + '» dosyasında hasta bilgisi olabilecek bir ifade var: «' + rk + '». Dosya alınmadı.';
              SN.log(SN.kisi(), 'Yükleme durduruldu', 'Olası hasta verisi: ' + f.name);
              bodyDosya();
              return;
            }
          }
          const tur = turTahmin(f.name);
          let ozet;
          if (text !== null) {
            const kel = (text.match(/\S+/g) || []).length;
            const ilk = (text.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean)[0] || '');
            ozet = SN.num(kel) + ' kelime okundu' + (ilk ? '; ilk satır: «' + (ilk.length > 80 ? ilk.slice(0, 80) + '…' : ilk) + '»' : '') + '. Konu başlıkları ve üslup işaretleri profilinize işlendi.';
          } else ozet = 'Belge alındı, metni ayıklandı. Kurum, unvan, yayın başlıkları ve üslup işaretleri profilinize işlenmek üzere sıraya alındı.';
          dosyaEkle({ ad: f.name, boyut: f.size, tur: tur, ozet: ozet }, 2000);
        };
        if (metinDosyasi(f)) readText(f).then(bitir); else bitir(null);
      });
    }
    function bodyDosya() {
      const body = q('#tn-body'); if (!body) return;
      const ornekler = T().dosyaOrnekleri || [];
      const kalanOrnek = ornekler.filter(function (o) { return !a.dosyalar.some(function (d) { return d.ad === o.ad; }) && !run.pending.some(function (d) { return d.ad === o.ad; }); });
      let h = '<div class="panel"><h2 class="h2">Belgelerinizi ekleyin</h2>' +
        '<p class="muted">Özgeçmişiniz, yayın listeniz ve daha önce yazdığınız yazılar, üslubunuzu ve alanlarınızı doğru kurmamıza yardım eder. En az bir belge yeterli.</p>' +
        '<div class="tn-drop" id="tn-fdrop"><input type="file" multiple accept=".pdf,.doc,.docx,.txt,.md,.pptx,.rtf,.odt" aria-label="Belge seçin"><b>Belge seçin ya da buraya bırakın</b><span>PDF, Word, sunum ya da metin; en çok 15 MB</span></div>' +
        '<div class="note">Görsel yüklenmez. Hasta verisi içeren belge yüklemeyin; şüpheli içerik otomatik durdurulur.</div>' +
        (run.dosyaUyari ? '<div class="tn-warn" role="alert">' + esc(run.dosyaUyari) + '</div>' : '') +
        (kalanOrnek.length ? '<div><button type="button" class="tn-link" id="tn-hazir">Hazır belgeleri ekle (' + kalanOrnek.length + ')</button></div>' : '') +
        '</div>';
      h += '<div class="panel"><h2 class="h2">Eklenen belgeler</h2>';
      if (!a.dosyalar.length && !run.pending.length) h += '<div class="empty">Henüz belge eklemediniz. Yukarıdan bir belge seçin.</div>';
      else {
        h += '<div class="list">' + run.pending.map(function (p) {
          return '<div class="it tn-it"><div class="grow"><b>' + esc(p.ad) + '</b> <span class="muted small">· ' + esc(fmtBoyut(p.boyut)) + '</span></div><span class="row small muted" role="status"><span class="spin"></span>İşleniyor</span></div>';
        }).join('') + a.dosyalar.map(function (d, i) {
          return '<div class="it tn-it"><div class="grow"><div class="row"><b style="overflow-wrap:anywhere">' + esc(d.ad) + '</b><span class="chip">' + esc(d.tur) + '</span><span class="muted small">' + esc(fmtBoyut(d.boyut)) + '</span></div>' +
            '<div class="small" style="margin-top:6px"><span class="muted">Dosyadan alınan:</span> ' + esc(d.ozet) + '</div></div>' +
            '<div class="row"><span class="chip ok">İşlendi</span><button type="button" class="btn ghost tn-sm" data-rm="' + i + '" aria-label="' + esc(d.ad) + ' dosyasını kaldır">Kaldır</button></div></div>';
        }).join('') + '</div>';
      }
      h += '</div>';
      body.innerHTML = h;
      const z = body.querySelector('#tn-fdrop');
      if (z) bindDrop(z, gercekDosyalar);
      const hz = body.querySelector('#tn-hazir');
      if (hz) hz.addEventListener('click', function () {
        run.dosyaUyari = '';
        kalanOrnek.forEach(function (o, i) { dosyaEkle({ ad: o.ad, boyut: 90000 + i * 137000, tur: o.tur, ozet: o.cikarilan, ornek: true }, 1200 + i * 700); });
      });
      body.querySelectorAll('[data-rm]').forEach(function (b) {
        b.addEventListener('click', function () {
          const d = a.dosyalar[Number(b.dataset.rm)]; if (!d) return;
          a.dosyalar.splice(Number(b.dataset.rm), 1); SN.save();
          SN.log(SN.kisi(), 'Dosya kaldırıldı', d.ad);
          SN.toast('Dosya kaldırıldı.');
          drawProgress(); drawCta(); badgeGuncelle(); bodyDosya();
        });
      });
    }

    /* ===== İkiz düğmesi ===== */
    const ADIMLAR = ['Üslubunuz çıkarılıyor', 'Hedef alanlar eşleniyor', 'Kaçındıklarınız kaydediliyor', 'Okur grupları belirleniyor', 'Profil olgunluğu hesaplanıyor'];
    function drawCta() {
      const box = q('#tn-cta'); if (!box) return;
      const h = hesap();
      if (run.ikiz) {
        box.innerHTML = '<h2 class="h2">Dijital ikiziniz oluşturuluyor</h2><div class="list" role="status">' +
          ADIMLAR.map(function (s, i) {
            const st = run.ikiz.adim > i ? 'ok' : (run.ikiz.adim === i ? 'cur' : '');
            return '<div class="it" style="padding:8px 0">' + (st === 'ok' ? '<span class="chip ok">' + CHECK + '</span>' : (st === 'cur' ? '<span class="spin"></span>' : '<span class="dot"></span>')) + '<div class="grow ' + (st ? '' : 'muted') + '">' + esc(s) + '</div></div>';
          }).join('') + '</div>';
        return;
      }
      if (a.ikiz) {
        box.innerHTML = '<h2 class="h2">Dijital ikiziniz hazır</h2><p class="muted small">Profilinizi inceleyebilir, üslup ve kuralları düzeltebilirsiniz.</p><div class="row"><button type="button" class="btn primary" id="tn-goikiz">Dijital ikizinizi görün</button></div>';
        box.querySelector('#tn-goikiz').addEventListener('click', function () { SN.go('ikiz'); });
        return;
      }
      const eksik = [];
      if (!h.mdDone) eksik.push('tanıtım dosyası ya da “dosyam yok” seçimi');
      if (!h.chatDone) eksik.push('sohbetin en az yarısı (' + h.ans + '/' + h.yarim + ' yanıt)');
      if (!h.fileDone) eksik.push('en az bir belge');
      const ok = eksik.length === 0;
      box.innerHTML = '<h2 class="h2">Son adım</h2>' +
        '<div class="tn-req" id="tn-why">' + (ok ? '<span class="chip ok">' + CHECK + 'Hazır</span><span>Üç adım tamam. Dijital ikizinizi oluşturabiliriz.</span>' : '<span class="chip warn">Eksik</span><span>Şunlar kaldı: ' + esc(eksik.join('; ')) + '.</span>') + '</div>' +
        '<div class="row"><button type="button" class="btn primary" id="tn-ikiz"' + (ok ? '' : ' disabled') + ' aria-describedby="tn-why">Dijital ikizinizi oluşturun</button></div>';
      const b = box.querySelector('#tn-ikiz');
      if (ok) b.addEventListener('click', function () {
        if (run.ikiz) return;
        run.ikiz = { adim: 0 };
        drawCta();
        ck.every(950, function (id) {
          if (!run.ikiz) { clearInterval(id); return; }
          run.ikiz.adim++;
          drawCta();
          if (run.ikiz.adim >= ADIMLAR.length) {
            clearInterval(id);
            ck.after(500, function () {
              a.ikiz = true; run.ikiz = null; SN.save();
              SN.log(SN.kisi(), 'Dijital ikiz oluşturuldu', h.ans + ' yanıt · ' + a.dosyalar.length + ' belge');
              SN.toast('Dijital ikiziniz hazır.');
              badgeGuncelle();
              SN.go('ikiz');
            });
          }
        });
      });
    }

    drawAll();
  }

  /* =====================================================================
     Rota: ikiz
     ===================================================================== */
  function hedefSirali() {
    const x = X();
    const base = ((T().ikiz || {}).hedefAlanlar || []).slice().sort(function (p, r) { return (p.oncelik || 99) - (r.oncelik || 99); });
    if (!x.sira) return base;
    const idx = function (z) { const i = x.sira.indexOf(z.alan); return i < 0 ? 999 : i; };
    return base.slice().sort(function (p, r) { return idx(p) - idx(r); });
  }

  function renderIkiz(el) {
    resetTimers();
    const ck = clock(el);
    const a = A(), x = X();
    SN.save();
    const ik = T().ikiz || {};
    if (!a.ikiz) {
      el.innerHTML = '<div class="vhead"><div><h1 class="h1">Dijital ikiz</h1><div class="sub">Yazım profiliniz, tanıma adımları bitince burada oluşur.</div></div></div>' +
        '<div class="empty"><p>Dijital ikiziniz henüz oluşturulmadı.</p><p class="small" style="margin:6px 0 12px">Tanıtım dosyanızı, sohbeti ve belgelerinizi tamamladığınızda oluşturabilirsiniz.</p><button type="button" class="btn primary" id="ik-git">Tanımaya git</button></div>';
      el.querySelector('#ik-git').addEventListener('click', function () { SN.go('tanima'); });
      return;
    }
    const q = function (s) { return el.querySelector(s); };
    const guven = Math.max(0, Math.min(100, Number(ik.guven) || 0));
    el.innerHTML =
      '<div class="vhead"><div><h1 class="h1">Dijital ikiz</h1><div class="sub">Sizi tanıdıkça şekillenen yazım profiliniz. Bunlar sizin söylediklerinizden çıkarıldı; her biri düzeltilebilir.</div></div></div>' +
      '<div class="panel blue"><div class="row between"><b>Profil olgunluğu</b><span class="kpi" style="font-size:22px">%' + guven + '</span></div>' + SN.bar(guven) +
      '<div class="small">Dijital ikiz sizin yerinize geçmez; yalnız sizin onayladığınız içerikte kullanılır.</div></div>' +
      '<div class="panel" id="ik-uslup"></div>' +
      '<div class="grid2"><div class="panel" id="ik-kac"></div><div class="panel" id="ik-okur"></div></div>' +
      '<div class="panel" id="ik-hedef"></div>' +
      '<div class="panel" id="ik-kural"></div>' +
      '<div class="panel" id="ik-eksik"></div>' +
      '<div class="panel" id="ik-deneme"></div>';

    /* Üslup */
    function drawUslup() {
      const b = q('#ik-uslup');
      const us = ik.uslup || [];
      b.innerHTML = '<h2 class="h2">Üslubunuz</h2>' + (us.length ? '<div class="list">' + us.map(function (u, i) {
        const g = x.gozden[u.ozellik];
        return '<div class="it tn-it"><div class="grow"><b>' + esc(u.ozellik) + '</b>' + (u.ornek ? '<div class="tn-q" style="margin-top:3px">‘' + esc(u.ornek) + '’</div>' : '') +
          (g !== undefined ? '<div class="small" style="margin-top:6px"><span class="chip warn">Gözden geçirilecek</span>' + (g ? ' ' + esc(g) : '') + '</div>' : '') + '</div>' +
          '<button type="button" class="btn tn-sm" data-u="' + i + '">' + (g !== undefined ? 'Geri al' : 'Bu benim dilim değil') + '</button></div>';
      }).join('') + '</div>' : '<div class="empty">Üslup bilgisi henüz yok. Tanıma adımlarını tamamlayın.</div>');
      b.querySelectorAll('[data-u]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const u = us[Number(btn.dataset.u)]; if (!u) return;
          if (x.gozden[u.ozellik] !== undefined) {
            delete x.gozden[u.ozellik]; SN.save();
            SN.log(SN.kisi(), 'Üslup işareti geri alındı', u.ozellik);
            drawUslup(); return;
          }
          const box = SN.modal('<div class="mhead"><h2 class="h2">Bu benim dilim değil</h2><button type="button" class="btn ghost" data-close aria-label="Kapat">Kapat</button></div>' +
            '<p class="muted small">' + esc(u.ozellik) + '</p>' +
            '<div class="field"><label for="ik-not">Kısa not (isteğe bağlı)</label><textarea id="ik-not" rows="3" placeholder="Örneğin: Bu kalıbı yalnız meslektaşlara yazarken kullanırım."></textarea></div>' +
            '<div class="note">Hasta bilgisi yazmayın.</div><div id="ik-nw" role="alert"></div>' +
            '<div class="row"><button type="button" class="btn primary" id="ik-nk">Kaydet</button><button type="button" class="btn ghost" data-close>Vazgeç</button></div>');
          box.querySelector('#ik-nk').addEventListener('click', function () {
            const v = box.querySelector('#ik-not').value.trim();
            const rk = hastaRiski(v);
            if (rk) { box.querySelector('#ik-nw').innerHTML = '<div class="tn-warn">Hasta bilgisi olabilecek bir ifade var: «' + esc(rk) + '». Lütfen çıkarın.</div>'; return; }
            x.gozden[u.ozellik] = v; SN.save();
            SN.log(SN.kisi(), 'Üslup özelliği gözden geçirilecek', u.ozellik + (v ? ' · ' + v : ''));
            SN.closeModal();
            SN.toast('İşaretlendi; yeni taslaklarda bu özellik yeniden değerlendirilecek.');
            if (ck.ok()) drawUslup();
          });
        });
      });
    }
    /* Kaçındıklarınız, okurlar */
    function drawListe(id, baslik, liste, bos) {
      q(id).innerHTML = '<h2 class="h2">' + esc(baslik) + '</h2>' + (liste.length ? '<ul style="margin:0;padding-left:18px">' + liste.map(function (s) { return '<li style="margin-bottom:6px;overflow-wrap:anywhere">' + esc(s) + '</li>'; }).join('') + '</ul>' : '<div class="empty">' + esc(bos) + '</div>');
    }
    /* Hedef alanlar */
    function drawHedef(odak) {
      const b = q('#ik-hedef');
      const L = hedefSirali();
      b.innerHTML = '<h2 class="h2">Hedef alanlarınız</h2><p class="muted small">Sıra, taslak konularının önceliğini belirler. Yukarı ve aşağı düğmeleriyle değiştirin.</p>' +
        (L.length ? '<div class="list">' + L.map(function (h, i) {
          return '<div class="it tn-it"><div class="ava tn-num" aria-hidden="true">' + (i + 1) + '</div><div class="grow"><b>' + esc(h.alan) + '</b>' + (h.neden ? '<div class="small muted">' + esc(h.neden) + '</div>' : '') + '</div>' +
            '<div class="row" style="flex-wrap:nowrap"><button type="button" class="btn tn-icbtn" data-i="' + i + '" data-d="-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="' + esc(h.alan) + ': yukarı taşı"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button>' +
            '<button type="button" class="btn tn-icbtn" data-i="' + i + '" data-d="1"' + (i === L.length - 1 ? ' disabled' : '') + ' aria-label="' + esc(h.alan) + ': aşağı taşı"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></div></div>';
        }).join('') + '</div>' : '<div class="empty">Hedef alan yok. Sohbette öncelik sorusunu yanıtlayın.</div>');
      b.querySelectorAll('[data-d]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const i = Number(btn.dataset.i), d = Number(btn.dataset.d), j = i + d;
          const arr = hedefSirali().map(function (z) { return z.alan; });
          if (j < 0 || j >= arr.length) return;
          const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
          x.sira = arr; SN.save();
          SN.log(SN.kisi(), 'Hedef alan sırası değişti', arr.join(' > '));
          drawHedef({ i: j, d: d });
          drawDenemeSecenek();
        });
      });
      if (odak) {
        let f = b.querySelector('[data-i="' + odak.i + '"][data-d="' + odak.d + '"]');
        if (!f || f.disabled) f = b.querySelector('[data-i="' + odak.i + '"]:not([disabled])');
        if (f) f.focus();
      }
    }
    /* Öğrenilen kurallar */
    function drawKural() {
      const b = q('#ik-kural');
      const K = SN.state.kurallar || [];
      b.innerHTML = '<h2 class="h2">Sizden öğrendiklerimiz</h2><p class="muted small">Düzeltmelerinizden çıkan kurallar. Birini kapatabilir ya da silebilirsiniz.</p>' +
        (K.length ? '<div class="list">' + K.map(function (k, i) {
          return '<div class="it tn-it"><div class="grow"><div class="' + (k.kapali ? 'muted' : '') + '" style="overflow-wrap:anywhere">' + esc(k.kural) + '</div><div class="small muted">' + esc(k.kaynak || '') + (k.tarih ? ' · ' + esc(k.tarih) : '') + '</div></div>' +
            '<div class="row"><span class="chip ' + (k.kapali ? '' : 'ok') + '">' + (k.kapali ? 'Kapalı' : 'Etkin') + '</span>' +
            '<button type="button" class="btn tn-sm" data-t="' + i + '">' + (k.kapali ? 'Aç' : 'Kapat') + '</button>' +
            '<button type="button" class="btn ghost tn-sm" data-s="' + i + '" aria-label="Kuralı sil: ' + esc(k.kural) + '">Sil</button></div></div>';
        }).join('') + '</div>' : '<div class="empty">Henüz öğrenilmiş kural yok. Taslakları düzelttikçe burada birikir.</div>');
      b.querySelectorAll('[data-t]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const k = K[Number(btn.dataset.t)]; if (!k) return;
          k.kapali = !k.kapali; SN.save();
          SN.log(SN.kisi(), k.kapali ? 'Üslup kuralı kapatıldı' : 'Üslup kuralı açıldı', k.kural);
          SN.toast(k.kapali ? 'Kural kapatıldı.' : 'Kural açıldı.');
          drawKural();
        });
      });
      b.querySelectorAll('[data-s]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const idx = Number(btn.dataset.s), k = K[idx]; if (!k) return;
          const box = SN.modal('<div class="mhead"><h2 class="h2">Kural silinsin mi?</h2><button type="button" class="btn ghost" data-close aria-label="Kapat">Kapat</button></div>' +
            '<p class="prose" style="white-space:normal">' + esc(k.kural) + '</p><p class="muted small">Silinen kural yeni taslaklarda uygulanmaz.</p>' +
            '<div class="row"><button type="button" class="btn warn" id="ik-sil">Sil</button><button type="button" class="btn ghost" data-close>Vazgeç</button></div>');
          box.querySelector('#ik-sil').addEventListener('click', function () {
            const cur = SN.state.kurallar.indexOf(k);
            if (cur >= 0) SN.state.kurallar.splice(cur, 1);
            SN.save();
            SN.log(SN.kisi(), 'Üslup kuralı silindi', k.kural);
            SN.closeModal(); SN.toast('Kural silindi.');
            if (ck.ok()) drawKural();
          });
        });
      });
    }
    /* Eksikler */
    function drawEksik() {
      const E = ik.eksikler || [];
      q('#ik-eksik').innerHTML = '<h2 class="h2">Profili güçlendirin</h2>' + (E.length ? '<div class="list">' + E.map(function (s) { return '<div class="it"><span class="dot warn"></span><div class="grow">' + esc(s) + '</div></div>'; }).join('') + '</div><div class="row"><button type="button" class="btn" id="ik-tn">Tanımaya dön</button></div>' : '<div class="empty">Şimdilik eksik görünmüyor.</div>');
      const t = q('#ik-tn'); if (t) t.addEventListener('click', function () { SN.go('tanima'); });
    }
    /* Deneme */
    function drawDenemeSecenek() {
      const s = q('#ik-konu'); if (!s) return;
      const cur = s.value;
      s.innerHTML = hedefSirali().map(function (h) { return '<option value="' + esc(h.alan) + '">' + esc(h.alan) + '</option>'; }).join('');
      if (cur) s.value = cur;
    }
    let denemeCalisiyor = false;
    function drawDeneme() {
      const b = q('#ik-deneme');
      b.innerHTML = '<h2 class="h2">Deneme: bu profille bir paragraf yazın</h2><p class="muted small">Bir konu seçin; profilinizle nasıl yazacağımızı görün. Yayınlanmaz.</p>' +
        '<div class="field"><label for="ik-konu">Konu</label><select class="in" id="ik-konu"></select></div>' +
        '<div class="row"><button type="button" class="btn primary" id="ik-yaz">Paragrafı yaz</button></div>' +
        '<div class="tn-out" id="ik-out" aria-live="polite"></div>';
      drawDenemeSecenek();
      q('#ik-yaz').addEventListener('click', function () {
        if (denemeCalisiyor) return;
        const alan = q('#ik-konu').value;
        if (!alan) { SN.toast('Önce bir hedef alan seçin.'); return; }
        denemeCalisiyor = true;
        const yaz = q('#ik-yaz'); yaz.disabled = true;
        const out = q('#ik-out');
        out.innerHTML = '<div class="row" role="status"><span class="spin"></span><span class="muted">Profiliniz okunuyor, paragraf hazırlanıyor…</span></div>';
        ck.after(2400, function () {
          const par = ornekParagraf(alan);
          out.innerHTML = '<div class="panel blue"><p class="prose" id="ik-par" style="white-space:normal"></p></div><div id="ik-son"></div>';
          const pe = q('#ik-par');
          let n = 0;
          ck.every(18, function (id) {
            n += 3;
            pe.textContent = par.slice(0, n);
            if (n >= par.length) {
              clearInterval(id);
              pe.textContent = par;
              denemeCalisiyor = false; yaz.disabled = false;
              SN.log(SN.kisi(), 'Deneme paragrafı üretildi', alan);
              q('#ik-son').innerHTML = '<div class="row" style="margin-top:8px"><span class="small muted">Bu size benziyor mu?</span><button type="button" class="btn tn-sm" data-g="evet">Benziyor</button><button type="button" class="btn tn-sm" data-g="hayir">Benzemiyor</button></div>' +
                '<div class="seal" style="margin-top:8px">' + esc((SN.D.hukuk || {}).aciklamaNotu || '') + '</div>';
              q('#ik-son').querySelectorAll('[data-g]').forEach(function (g) {
                g.addEventListener('click', function () {
                  SN.log(SN.kisi(), 'Deneme paragrafı geri bildirimi', alan + ': ' + (g.dataset.g === 'evet' ? 'benziyor' : 'benzemiyor'));
                  SN.toast(g.dataset.g === 'evet' ? 'Teşekkürler, kaydedildi.' : 'Kaydedildi; bu geri bildirim üslup profilinize işlenecek.');
                });
              });
            }
          });
        });
      });
    }

    drawUslup();
    drawListe('#ik-kac', 'Kaçındıklarınız', ik.kacinilanlar || [], 'Kaçındığınız konu kaydedilmedi.');
    drawListe('#ik-okur', 'Okurlarınız', ik.okurlar || [], 'Okur grubu kaydedilmedi.');
    drawHedef();
    drawKural();
    drawEksik();
    drawDeneme();
  }

  SN.register('tanima', {
    title: 'Tanıma', roles: ['hekim'], order: 30, icon: 'tanima',
    badge: function () { return hesap().kalan; },
    render: renderTanima
  });
  SN.register('ikiz', {
    title: 'Dijital ikiz', short: 'İkiz', roles: ['hekim'], order: 40, icon: 'ikiz',
    render: renderIkiz
  });
})();
