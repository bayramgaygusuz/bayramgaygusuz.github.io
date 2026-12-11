/* Hekim · içerik onayı, haftalık brif, hesap ve onaylar.
   Rotalar: icerikler (+ icerikler/<id>), brif, hesap. Rol: hekim.
   Kalıcı alan: state.x_icerik = { kuyruk, kayit, brif, bildirim, hesap }.
   Zamanlayıcılar yalnız durumu (SN.state) değiştirir; ekran açıksa yeniden çizilir. DOM'a doğrudan yazmaz. */
(function () {
  'use strict';
  if (!window.SN) return;
  const SN = window.SN, esc = SN.esc;

  /* ---------- ek stiller ---------- */
  if (!document.getElementById('css-hekim-icerik')) {
    const st = document.createElement('style');
    st.id = 'css-hekim-icerik';
    st.textContent =
      '.hi-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
      '.hi-wrap{overflow-wrap:anywhere}' +
      '.hi-back{display:inline-flex;align-items:center;min-height:42px;font-size:14px;font-weight:500;text-decoration:none}' +
      '.hi-btns{display:flex;flex-wrap:wrap;gap:8px}' +
      '.hi-btns .btn{flex:1 1 130px;justify-content:center}' +
      '.hi-opt{display:flex;gap:10px;align-items:flex-start;min-height:44px;padding:9px 11px;border:1px solid var(--line);border-radius:10px;cursor:pointer;font-size:14.5px}' +
      '.hi-opt input{margin-top:2px;width:18px;height:18px;accent-color:var(--blue);flex:none}' +
      '.hi-opt:has(input:checked){border-color:var(--blue);background:var(--blueBg)}' +
      '.hi-post{border:1px solid var(--line);border-radius:12px;padding:14px;background:var(--surface);display:flex;flex-direction:column;gap:10px}' +
      '.hi-ptop{display:flex;gap:10px;align-items:center}' +
      '.hi-ptop b{display:block;font-size:14.5px;line-height:1.25}' +
      '.hi-ptop span.s{display:block;font-size:12.5px;color:var(--soft);line-height:1.3}' +
      '.hi-ptext{font-size:14.5px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}' +
      '.hi-fade{opacity:.55}.hi-fade:hover,.hi-fade:focus-within{opacity:.92}' +
      '.hi-err{color:var(--red);font-size:13.5px;font-weight:500}' +
      '.hi-ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:5px}' +
      '.hi-flag{display:flex;flex-direction:column;gap:3px;padding:9px 11px;border-radius:10px;background:var(--surface2);border:1px solid var(--line)}' +
      '.hi-sec{display:flex;flex-direction:column;gap:6px;margin-top:4px}' +
      '.hi-row{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;padding:11px 0;border-bottom:1px solid var(--line)}' +
      '.hi-row:last-child{border-bottom:0}' +
      '.hi-row .grow{flex:1 1 220px}' +
      '.hi-log{display:grid;grid-template-columns:minmax(0,88px) minmax(0,1fr);gap:2px 12px;padding:9px 0;border-bottom:1px solid var(--line);font-size:14px}' +
      '.hi-log:last-child{border-bottom:0}.hi-log .t{color:var(--soft);font-size:12.5px;padding-top:2px}' +
      '@media(max-width:600px){.hi-log{grid-template-columns:minmax(0,1fr)}}';
    document.head.appendChild(st);
  }

  /* ---------- yardımcılar ---------- */
  const DURUM_SIRA = { hekimde: 0, onaylandi: 1, hukukta: 2, 'etik-ajanda': 3, yayinlandi: 4, iade: 5 };
  const TOHUM = { /* ilk veride zaten tamamlanmış adımların tarihleri */
    D1: { hukuk: '27 Kas', onay: '30 Kas', yayin: '1 Ara' },
    D2: { hukuk: '2 Ara', onay: '4 Ara' },
    D3: { hukuk: '9 Ara' },
    D6: { hukuk: '4 Ara', onay: '6 Ara', yayin: '7 Ara' }
  };
  const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  const ui = { duzenle: false };
  let seq = 0;
  const timers = {};

  function kim() { const r = (SN.ROLES || []).find(x => x.id === 'hekim'); return r ? r.kisi : SN.hekim().ad; }
  function bugun() { return SN.now().split(' ').slice(0, 2).join(' '); }
  function kisa(s, n) { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trim() + '…' : s; }
  function kelime(s) { const m = String(s || '').trim().match(/\S+/g); return m ? m.length : 0; }
  function ozet(s) {
    s = String(s || ''); let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
  }
  function low(s) { return String(s || '').toLocaleLowerCase('tr-TR'); }
  function taslaklar() { const s = SN.state; if (!Array.isArray(s.taslaklar)) s.taslaklar = []; return s.taslaklar; }
  function bul(id) { return taslaklar().find(t => t.id === id); }
  function canli(el, sira) { return !!el && el.isConnected && sira === seq; }

  function X() {
    const s = SN.state, x = s.x_icerik = s.x_icerik || {};
    x.kuyruk = x.kuyruk || []; x.kayit = x.kayit || {};
    x.brif = x.brif || {}; x.brif.ilgisiz = x.brif.ilgisiz || {}; x.brif.istek = x.brif.istek || {};
    const b = x.bildirim = x.bildirim || {};
    if (b.epostaTaslak === undefined) b.epostaTaslak = true;
    if (b.epostaBrif === undefined) b.epostaBrif = true;
    if (b.waBrif === undefined) b.waBrif = false;
    if (b.waTaslak === undefined) b.waTaslak = false;
    if (!b.gun) b.gun = 'Pazartesi';
    const h = x.hesap = x.hesap || {};
    if (!h.riza) h.riza = { acik: true, t: '28 Kas' };
    h.aydinlatma = h.aydinlatma || '28 Kas';
    h.bagli = h.bagli || {};
    h.talepler = h.talepler || [];
    return x;
  }
  function sayac() { return taslaklar().filter(t => t.durum === 'hekimde').length; }

  /* Nav rozetini ekranı yeniden çizmeden günceller. */
  function rozet() {
    const a = document.querySelector('#nav a[href="#icerikler"]');
    if (!a) return;
    let c = a.querySelector('.cnt'); const n = sayac();
    if (n) { if (!c) { c = document.createElement('span'); c.className = 'cnt'; a.appendChild(c); } c.textContent = n; }
    else if (c) c.remove();
  }
  /* Açık ekran bu modüle aitse ve kullanıcı yazı yazmıyorsa yeniden çizer. */
  function yenile() {
    rozet();
    if (!/^#(icerikler|brif|hesap)(\/|$)/.test(location.hash || '')) return;
    if (ui.duzenle) return;
    const m = document.getElementById('modal');
    if (m && !m.hidden) return;
    const y = window.scrollY;
    SN.render();
    window.scrollTo(0, y);
  }

  /* ---------- arka plan geçişleri (durum önce state'e yazılır) ---------- */
  function yeniId() {
    let mx = 0;
    taslaklar().forEach(t => { const m = /^D(\d+)$/.exec(t.id); if (m) mx = Math.max(mx, +m[1]); });
    X().kuyruk.forEach(e => { const m = /^D(\d+)$/.exec(e.id || ''); if (m) mx = Math.max(mx, +m[1]); });
    return 'D' + (mx + 1);
  }
  function uyarla(alan) {
    const T = taslaklar();
    const kaynak = T.filter(t => t.hedefAlan === alan && t.durum !== 'iade' && (t.etikSonuc || {}).karar === 'uygun' && t.metin)[0] ||
      T.filter(t => t.durum !== 'iade' && (t.etikSonuc || {}).karar === 'uygun' && t.metin)[0];
    const kaynaklar = kaynak ? (kaynak.kaynaklar || []).slice() : [];
    let paras = kaynak ? String(kaynak.metin).split(/\n\s*\n/) : [];
    let metin;
    if (paras.length >= 3) {
      const son = paras.filter(p => /doktorunuz|ekibinizle/i.test(p));
      metin = [paras[0], paras[1], paras[2]].concat(son.length && paras.indexOf(son[0]) > 2 ? [son[0]] : []).join('\n\n');
    } else {
      metin = alan + ' konusunda ailelerden sık soru alıyorum. Bu yazıda yalnız tek bir noktaya odaklanıyorum.\n\nGördüğüm kadarıyla en çok yoran şey belirsizlik; açık bir izlem planı ailelerin yükünü hafifletiyor.\n\nKaygınız varsa ilk adım, çocuk doktorunuzla birlikte değerlendirme yapmak.';
    }
    return { metin: metin, kaynaklar: kaynaklar };
  }
  function uygula(e) {
    const x = X();
    if (e.tur === 'yeni') {
      const u = uyarla(e.alan);
      taslaklar().push({
        id: e.id, baslik: e.alan + ': ailelerin en sık sorduğu sorular', kanal: 'LinkedIn', hedefAlan: e.alan, tur: 'bilgilendirme',
        metin: u.metin, kaynaklar: u.kaynaklar, durum: 'etik-ajanda',
        etikSonuc: { karar: '', isaretliIfadeler: [], not: 'Etik ajan taslağı denetliyor; sonuç hazır olunca burada görünür.' },
        hekimDuzeltmesi: null, istek: e.not || ''
      });
      SN.log('Selfnova', 'Taslak hazırlandı', e.id + ' · ' + e.alan + ' · etik denetime gönderildi');
      x.kuyruk.push({ k: 'g' + e.id + '-' + Date.now(), tur: 'gecis', id: e.id, den: 'etik-ajanda', hedef: 'hukukta', due: Date.now() + 6000 + Math.floor(Math.random() * 2000) });
    } else if (e.tur === 'gecis') {
      const t = bul(e.id);
      if (!t || t.durum !== e.den) return;
      const kayit = x.kayit[t.id] || {};
      const bulgu = [];
      if (kayit.ilkMetin != null) { /* yalnız hekim düzeltmesinden sonra yeni bulgu ara */
        const onceki = SN.scan(kayit.ilkMetin).map(h => low(h.ifade));
        SN.scan(t.metin).forEach(h => { if (onceki.indexOf(low(h.ifade)) < 0 && bulgu.indexOf(h.ifade) < 0) bulgu.push(h.ifade); });
      }
      (((kayit.oncekiEtik || {}).isaretliIfadeler) || []).forEach(p => { if (p && String(t.metin).indexOf(p) >= 0 && bulgu.indexOf(p) < 0) bulgu.push(p); });
      if (bulgu.length) {
        t.etikSonuc = { karar: 'duzeltilmeli', isaretliIfadeler: bulgu, not: 'Metinde kural kartlarına takılan ifadeler var; çıkarılıp yeniden denetlenmesi gerekir. Bu bir öneridir.' };
      } else if (e.hedef === 'hekimde') {
        t.etikSonuc = { karar: 'uygun', isaretliIfadeler: [], not: 'Düzeltilen metin yeniden denetlendi; yeni bulgu yok. Düzeltme farkı hukukçunun kaydına eklendi.' };
      } else {
        t.etikSonuc = { karar: 'uygun', isaretliIfadeler: [], not: 'Ön tarama temiz: üstünlük iddiası, sonuç vaadi, randevu çağrısı ya da hasta ayrıntısı bulunmadı. Bu bir öneridir; hukukçu incelemesi sürüyor.' };
      }
      t.durum = e.hedef;
      if (e.hedef === 'hukukta') SN.log('Etik ajan', 'Taslak hukukçuya iletildi', t.id + ' · ' + t.baslik);
      else SN.log('Etik ajan', 'Yeniden denetim tamamlandı', t.id + ' · ' + (bulgu.length ? bulgu.length + ' ifade hâlâ işaretli' : 'yeni bulgu yok'));
    }
  }
  function calistir(k) {
    delete timers[k];
    const x = X(); const i = x.kuyruk.findIndex(e => e.k === k);
    if (i < 0) return;
    const e = x.kuyruk.splice(i, 1)[0];
    uygula(e);
    SN.save();
    planla();
    yenile();
  }
  function planla() {
    X().kuyruk.forEach(e => {
      if (timers[e.k]) return;
      timers[e.k] = setTimeout(() => calistir(e.k), Math.max(0, e.due - Date.now()));
    });
  }
  /* Sayfa yenilendikten sonra süresi dolmuş bekleyenleri uygular. */
  function gecikmisleriIsle() {
    const x = X(); let n = 0, guard = 0;
    for (;;) {
      const i = x.kuyruk.findIndex(e => e.due <= Date.now());
      if (i < 0 || guard++ > 50) break;
      const e = x.kuyruk.splice(i, 1)[0];
      if (timers[e.k]) { clearTimeout(timers[e.k]); delete timers[e.k]; }
      uygula(e); n++;
    }
    if (n) SN.save();
  }
  function hazirla() { gecikmisleriIsle(); planla(); }

  /* ---------- kayıt okuyucular ---------- */
  function kartBul(p) { const r = SN.scan(p || ''); return r.length ? r[0].kart : null; }
  function hukukKaydi(t) {
    const x = X(), k = x.kayit[t.id] || {};
    if (k.hukukOnay) return k.hukukOnay;
    const m = /(\d{1,2}\s+[A-Za-zÇĞİÖŞÜçğıöşü]+)['’]\s*\w+\s+verildi/.exec((t.etikSonuc || {}).not || '');
    if (m) return { kim: 'Av. Deniz Karaca', t: m[1] };
    const l = (SN.state.log || []).find(r => String(r.detay || '').indexOf(t.id) >= 0 && /hukuk/i.test(r.kim + ' ' + r.eylem) && /onay/i.test(r.eylem));
    if (l) return { kim: l.kim, t: l.t };
    if (TOHUM[t.id] && TOHUM[t.id].hukuk) return { kim: 'Av. Deniz Karaca', t: TOHUM[t.id].hukuk };
    return null;
  }
  function onayKaydi(t) {
    const k = X().kayit[t.id] || {};
    if (k.onay) return k.onay;
    if (TOHUM[t.id] && TOHUM[t.id].onay) return { kim: kim(), t: TOHUM[t.id].onay, hash: ozet(t.metin), kelime: kelime(t.metin), surum: 1 };
    return null;
  }
  function yayinKaydi(t) {
    const k = X().kayit[t.id] || {};
    if (k.yayin) return k.yayin;
    if (TOHUM[t.id] && TOHUM[t.id].yayin) return { t: TOHUM[t.id].yayin };
    return null;
  }
  function yolcuAdim(t) {
    const d = t.durum;
    return d === 'etik-ajanda' ? 1 : d === 'hukukta' ? 2 : d === 'hekimde' ? 3 : d === 'onaylandi' ? 4 : d === 'yayinlandi' ? 5 : 0;
  }
  function paylasimMetni(t) {
    const not = (SN.D.hukuk || {}).aciklamaNotu || '';
    return String(t.metin || '') + (not ? '\n\n' + not : '');
  }
  function kopyala(text) {
    function yedek() {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy'); ta.remove(); return ok;
      } catch (e) { return false; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true, () => yedek());
    }
    return Promise.resolve(yedek());
  }

  function kartMeta(p) {
    const k = kartBul(p);
    return k ? '<span class="muted small">' + esc(k.id + ' · ' + k.ad) + ' · ' + esc(k.dayanak || '') + (k.teyit ? ' (madde numarası teyit edilecek)' : '') + '</span>' : '<span class="muted small">Kural kartı eşleşmesi bulunamadı; etik ajan bağlamdan işaretledi.</span>';
  }

  /* ---------- yeni konu isteği ---------- */
  function alanTahmin(s) {
    const l = low(s);
    if (/diyabet|sensör|glukoz|insülin/.test(l)) return 'Tip 1 diyabette teknoloji kullanımı';
    if (/ergenlik|puberte|telarş/.test(l)) return 'Erken ergenlik';
    if (/obezite|kilo|uyku|ekran/.test(l)) return 'Çocukluk çağı obezitesi';
    return '';
  }
  function hedefAlanlar() {
    const ik = (SN.D.tanima || {}).ikiz || {};
    let a = (ik.hedefAlanlar || []).slice().sort((p, q) => (p.oncelik || 9) - (q.oncelik || 9)).map(h => h.alan).filter(Boolean);
    if (!a.length) taslaklar().forEach(t => { if (t.hedefAlan && a.indexOf(t.hedefAlan) < 0) a.push(t.hedefAlan); });
    return a;
  }
  function yeniKonuModal(on) {
    on = on || {};
    const x = X();
    if (!x.hesap.riza.acik) {
      SN.toast('Açık rızanız geri alındığı için yeni taslak hazırlanamıyor. Hesap ve onaylar ekranından yeniden verebilirsiniz.');
      return;
    }
    const alanlar = hedefAlanlar();
    if (!alanlar.length) { SN.toast('Önce hedef alanlarınız belirlenmeli.'); return; }
    const sec = on.alan && alanlar.indexOf(on.alan) >= 0 ? on.alan : alanlar[0];
    const box = SN.modal(
      '<div class="mhead"><h2 class="h2">Yeni konu iste</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
      '<p class="muted small">Konuyu seçin; sistem sesinize uygun bir taslak hazırlasın. Taslak önce etik denetimden ve hukukçudan geçer, sonra size gelir.</p>' +
      '<div class="field"><label for="hi-alan">Hedef alan</label><select class="in" id="hi-alan">' +
      alanlar.map(a => '<option value="' + esc(a) + '"' + (a === sec ? ' selected' : '') + '>' + esc(a) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="hi-not">Kısa not (isteğe bağlı)</label><textarea id="hi-not" rows="3" maxlength="240" style="min-height:84px" placeholder="Örneğin: ailelerin en sık sorduğu soruyu ele alalım">' + esc(on.not || '') + '</textarea>' +
      '<span class="note">Hasta bilgisi, ad ya da tarih yazmayın; sistem hasta verisi işlemez.</span></div>' +
      '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn primary" id="hi-gonder" type="button">Taslak iste</button></div>');
    const sel = box.querySelector('#hi-alan'); sel.focus();
    box.querySelector('#hi-gonder').addEventListener('click', () => {
      const alan = sel.value, not = box.querySelector('#hi-not').value.trim().slice(0, 240);
      const xx = X();
      if (xx.kuyruk.filter(e => e.tur === 'yeni').length >= 3) { SN.toast('Önceki istekleriniz hâlâ hazırlanıyor; biraz bekleyin.'); return; }
      const id = yeniId();
      xx.kuyruk.push({ k: 'y' + id, tur: 'yeni', id: id, alan: alan, not: not, due: Date.now() + 3000 + Math.floor(Math.random() * 1000) });
      if (on.brifKey != null) xx.brif.istek[on.brifKey] = true;
      SN.log(kim(), 'Yeni konu istendi', alan + (not ? ' · ' + kisa(not, 80) : ''));
      SN.save(); planla(); SN.closeModal();
      SN.toast('Konu isteğiniz alındı. Taslak hazırlanıyor.');
      SN.render();
    });
  }

  /* ---------- rota: icerikler ---------- */
  function satirHtml(t) {
    let alt = '';
    if (t.durum === 'hekimde') alt = '<div class="small" style="color:var(--orange)">Etik denetim ve hukuk onayından geçti · onayınız bekleniyor</div>';
    else if (t.durum === 'onaylandi') alt = '<div class="muted small">Onayladınız · LinkedIn paylaşımı sizde</div>';
    else if (t.durum === 'hukukta') alt = '<div class="muted small">Hukukçu inceliyor</div>';
    else if (t.durum === 'etik-ajanda') alt = '<div class="muted small">Etik ajan denetliyor · henüz size gelmedi</div>';
    else if (t.durum === 'iade') alt = '<div class="muted small">Geri çevirdiniz</div>';
    return '<a class="it" href="#icerikler/' + encodeURIComponent(t.id) + '"><div class="grow hi-wrap"><b>' + esc(t.baslik) + '</b><div class="muted small">' + esc(t.kanal) + ' · ' + esc(t.hedefAlan) + '</div>' + alt + '</div>' + SN.durumChip(t.durum) + '</a>';
  }
  function listeCiz(el) {
    const x = X(), T = taslaklar();
    const bek = T.filter(t => t.durum === 'hekimde');
    const diger = T.filter(t => t.durum !== 'hekimde').sort((a, b) => (DURUM_SIRA[a.durum] == null ? 9 : DURUM_SIRA[a.durum]) - (DURUM_SIRA[b.durum] == null ? 9 : DURUM_SIRA[b.durum]));
    const hazirlanan = x.kuyruk.filter(e => e.tur === 'yeni');
    el.innerHTML =
      '<div class="vhead"><div><h1 class="h1">İçerikler</h1><p class="sub">Yazılarınız önce etik ajandan ve hukukçudan geçer; sizin onayınız olmadan hiçbiri yayınlanmaz. Her yazı tek tek onaylanır.</p></div>' +
      '<button class="btn primary" type="button" data-a="yeni">Yeni konu iste</button></div>' +
      '<section class="panel" aria-labelledby="hi-b1"><div class="row between"><h2 class="h2" id="hi-b1">Onayınızı bekleyenler</h2>' + (bek.length ? '<span class="chip warn">' + bek.length + '</span>' : '') + '</div>' +
      (bek.length ? '<div class="list">' + bek.map(satirHtml).join('') + '</div>' :
        '<div class="empty">Şu an onayınızı bekleyen yazı yok. Yeni bir yazı hazır olduğunda burada görünür; isterseniz “Yeni konu iste” ile konu önerebilirsiniz.</div>') + '</section>' +
      '<section class="panel" aria-labelledby="hi-b2"><h2 class="h2" id="hi-b2">Diğer içerikler</h2>' +
      (hazirlanan.length || diger.length ?
        '<div class="list" role="status">' +
        hazirlanan.map(e => '<div class="it"><span class="spin" aria-hidden="true" style="margin-top:3px"></span><div class="grow hi-wrap"><b>Taslak hazırlanıyor</b><div class="muted small">' + esc(e.alan) + ' · etik denetime gönderilecek</div></div></div>').join('') +
        diger.map(satirHtml).join('') + '</div>' :
        '<div class="empty">Henüz başka içerik yok.</div>') + '</section>' +
      '<p class="note">Toplu onay yoktur: her taslağı metni ve kaynaklarıyla birlikte ayrı ayrı onaylarsınız.</p>';
  }

  /* ---------- rota: icerikler/<id> ---------- */
  function yolculukHtml(t) {
    const ad = ['Taslak', 'Etik denetim', 'Hukuk onayı', 'Hekim onayı', 'Yayın'];
    const cur = yolcuAdim(t);
    return '<div class="steps" role="list" aria-label="Yolculuk">' + ad.map((a, i) => {
      const cls = cur >= 5 || i < cur ? 'done' : i === cur ? 'now' : '';
      const sr = cls === 'done' ? ' <b class="hi-sr">(tamamlandı)</b>' : cls === 'now' ? ' <b class="hi-sr">(şu an)</b>' : '';
      return '<span role="listitem" class="' + cls + '"' + (cls === 'now' ? ' aria-current="step"' : '') + '>' + esc(a) + sr + '</span>';
    }).join('') + '</div>';
  }
  function onizlemeHtml(t) {
    const h = SN.hekim(), not = (SN.D.hukuk || {}).aciklamaNotu || '';
    return '<div class="hi-post" aria-label="LinkedIn gönderisi önizlemesi"><div class="hi-ptop"><div class="ava">' + esc(SN.initials(kim())) + '</div><div><b>' + esc(kim()) + '</b><span class="s">' + esc([h.uzmanlik, h.kurum].filter(Boolean).join(' · ')) + '</span><span class="s">Şimdi · LinkedIn</span></div></div>' +
      '<div class="hi-ptext">' + SN.nl2br(t.metin) + (not ? '<br><br><span class="muted">' + esc(not) + '</span>' : '') + '</div></div>';
  }
  function kayitSatirlari(t) {
    const x = X(), k = x.kayit[t.id] || {}, out = [];
    const hk = hukukKaydi(t);
    if (['hekimde', 'onaylandi', 'yayinlandi', 'iade'].indexOf(t.durum) >= 0) {
      out.push('<div><b>Hukukçu onayı</b><div class="small muted">' + (hk ? esc(hk.kim) + ' · ' + esc(hk.t) : 'Kayıt denetim izinde') + '</div></div>');
    } else if (t.durum === 'hukukta') {
      out.push('<div><b>Hukukçu onayı</b><div class="small muted">İnceleme sürüyor. Onay verildiğinde kim tarafından ve ne zaman verildiği burada görünür.</div></div>');
    } else {
      out.push('<div><b>Hukukçu onayı</b><div class="small muted">Etik denetimden sonra hukukçuya gider.</div></div>');
    }
    if (k.duzeltildi) out.push('<div><b>Düzeltme</b><div class="small muted">Metin ' + (k.surumler || []).length + ' sürüm; düzeltme farkı hukukçunun kaydına eklendi.</div></div>');
    return out.join('');
  }
  function detayCiz(el, id, sira) {
    const t = bul(id);
    if (!t) {
      el.innerHTML = '<div class="vhead"><div><h1 class="h1">İçerik bulunamadı</h1></div></div><div class="empty">Bu içerik listenizde yok. <a href="#icerikler">İçerikler listesine dön</a>.</div>';
      return;
    }
    const x = X(), k = x.kayit[t.id] || {};
    const E = t.etikSonuc || {}, isaretli = (E.isaretliIfadeler || []).filter(Boolean);
    const kalan = isaretli.filter(p => String(t.metin || '').indexOf(p) >= 0);
    const karar = { uygun: ['ok', 'Uygun'], duzeltilmeli: ['warn', 'Düzeltilmeli'], yayinlanamaz: ['bad', 'Yayınlanamaz'] }[E.karar];
    const sinirda = isaretli.some(p => { const c = kartBul(p); return c && c.seviye === 'sinirda'; });
    const kaynakHtml = (t.kaynaklar || []).length ? '<ol class="small hi-ul" style="padding-left:22px">' + t.kaynaklar.map(s => '<li class="hi-wrap">' + esc(s) + '</li>').join('') + '</ol>' :
      '<p class="small" style="color:var(--orange)">Bu yazı için kaynak belirtilmemiş; dayanağı görmeden onay vermeyin.</p>';
    const aciklama = (SN.D.hukuk || {}).aciklamaNotu || '';

    /* etik panel */
    let etik;
    if (!E.karar && t.durum === 'etik-ajanda') {
      etik = '<p class="row" role="status"><span class="spin" aria-hidden="true"></span><span>Etik ajan denetliyor. Sonuç hazır olunca burada görünür.</span></p>';
    } else {
      etik = '<div class="row">' + (karar ? '<span class="chip ' + karar[0] + '">' + karar[1] + '</span>' : '') + '<span class="muted small">Etik ajan önerisi; onay yerine geçmez</span></div>' +
        (E.not ? '<p class="small hi-wrap">' + esc(E.not) + '</p>' : '') +
        (isaretli.length ? '<div class="hi-sec"><b class="small">İşaretli ifadeler</b>' + isaretli.map(p => {
          const var_ = String(t.metin || '').indexOf(p) >= 0;
          return '<div class="hi-flag"><span class="hi-wrap">' + SN.mark(p, [p], var_ ? 'bad' : 'warn') + '</span>' + kartMeta(p) +
            '<span class="small">' + (var_ ? 'Metinde duruyor' : 'Metinden çıkarıldı') + '</span></div>';
        }).join('') + '</div>' : '') +
        (sinirda ? '<p class="small" style="color:var(--orange)">Sınırda seviyeli bir kart tetiklendi: karar ne olursa olsun hukukçu da inceler.</p>' : '');
    }
    const hukukEtik = '<section class="panel" aria-labelledby="hi-e1"><h2 class="h3" id="hi-e1">Etik denetim ve hukuk</h2>' + etik + '<div class="hi-sec">' + kayitSatirlari(t) + '</div></section>';

    /* onay / yayın kaydı */
    const on = onayKaydi(t), yy = yayinKaydi(t);
    let kayitPanel = '';
    if (on || yy || k.geri) {
      kayitPanel = '<section class="panel" aria-labelledby="hi-k1"><h2 class="h3" id="hi-k1">Onay ve yayın kaydı</h2>' +
        (on ? '<div class="seal"><b>Hekim onayı · değiştirilemez kayıt</b><br>Onaylayan: ' + esc(on.kim) + '<br>Zaman: ' + esc(on.t) + '<br>Metin sürümü: ' + esc(String(on.surum || 1)) + ' · ' + esc(String(on.kelime || kelime(t.metin))) + ' kelime · özet #' + esc(on.hash || ozet(t.metin)) + (on.kurumIzni ? '<br>Kurum izni beyanı verildi' : '') + '</div>' : '') +
        (yy ? '<p class="small">Paylaşıldı olarak işaretlendi: ' + esc(yy.t) + (yy.url ? ' · ' + (/^https:\/\//.test(yy.url) ? '<a href="' + esc(yy.url) + '" target="_blank" rel="noopener noreferrer">gönderi bağlantısı</a>' : esc(yy.url)) : '') + '</p>' : '') +
        (k.geri ? '<p class="small" style="color:var(--orange)">Yayından kaldırma talebi kaydedildi: ' + esc(k.geri) + '. Gönderiyi LinkedIn hesabınızdan da silin; kayıt değişmez.</p>' : '') + '</section>';
    }

    /* düzeltme farkı */
    let duz = '';
    const hd = t.hekimDuzeltmesi;
    if (hd && (hd.once != null || hd.sonra != null) && (t.durum !== 'hekimde' || k.duzeltildi)) {
      duz = '<section class="panel" aria-labelledby="hi-d1"><h2 class="h3" id="hi-d1">Sizin düzeltmeniz</h2>' +
        '<div class="prose hi-wrap" style="font-size:14.5px">' + SN.diff(hd.once, hd.sonra) + '</div>' +
        '<p class="small"><b>Bu düzeltmeden öğrenilen:</b> ' + esc(hd.ogrenilen || 'Düzeltmeniz üslup tercihi olarak kaydedildi.') + '</p>' +
        '<p class="note">Öğrenilen kuralları Hesap ve onaylar ekranından görebilir, silebilirsiniz.</p></section>';
    }

    /* eylem paneli */
    let act = '', paylas = '';
    if (t.durum === 'hekimde') {
      act = '<section class="panel orange" aria-labelledby="hi-a1" id="hi-act"><h2 class="h3" id="hi-a1">Onayınız bekleniyor</h2>' +
        '<p class="small">Metni ve kaynakları okuyun. Siz onaylamadan hiçbir şey yayınlanmaz.' + (karar ? ' Etik ajan önerisi: <b>' + karar[1].toLocaleLowerCase('tr-TR') + '</b>.' : '') + '</p>' +
        (kalan.length ? '<p class="hi-err" role="alert">Metinde işaretli ifadeler duruyor. Onay için önce Düzelt ile bu ifadeleri çıkarın.</p>' : '') +
        '<div class="hi-btns"><button class="btn primary" type="button" data-a="onayla"' + (kalan.length ? ' disabled aria-disabled="true"' : '') + '>Onayla</button>' +
        '<button class="btn" type="button" data-a="duzelt">Düzelt</button><button class="btn warn" type="button" data-a="iade">Geri çevir</button></div></section>';
    } else if (t.durum === 'etik-ajanda') {
      act = '<section class="panel blue" role="status"><h2 class="h3">Etik denetimde</h2><p class="small">' + (k.duzeltildi ? 'Düzeltmeniz yeniden etik denetimden geçiyor. Bittiğinde bu ekranda onay eylemleri açılır.' : 'Bu taslak henüz size gönderilmedi. Etik denetim ve hukuk onayından sonra onayınıza gelir.') + '</p></section>';
    } else if (t.durum === 'hukukta') {
      act = '<section class="panel blue"><h2 class="h3">Hukuk onayında</h2><p class="small">Hukukçu taslağı inceliyor. Onaya hazır olduğunda size bildirim gelir; şimdilik bir şey yapmanız gerekmiyor.</p></section>';
    } else if (t.durum === 'onaylandi') {
      paylas = '<section class="panel" aria-labelledby="hi-p1" id="hi-act"><h2 class="h3" id="hi-p1">LinkedIn\'de paylaş</h2>' +
        '<p class="small">Pilot aşamasında metni kopyalayıp kendi LinkedIn hesabınızdan siz paylaşırsınız. Açıklama notu metinle birlikte kopyalanır; lütfen silmeyin.</p>' + onizlemeHtml(t) +
        '<div class="field"><label for="hi-url">Gönderi bağlantısı (isteğe bağlı)</label><input type="text" id="hi-url" inputmode="url" autocomplete="off" placeholder="https://www.linkedin.com/posts/…"></div>' +
        '<div class="hi-btns"><button class="btn primary" type="button" data-a="kopyala">Metni kopyala</button>' +
        '<a class="btn" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">LinkedIn\'i aç</a>' +
        '<button class="btn" type="button" data-a="paylastim">Paylaştım olarak işaretle</button></div>' +
        '<p class="note">Paylaştıktan sonra işaretlemeniz kaydı tamamlar. Gönderiye gelen yorumlar izlenir; tıbbi soru içeren yorumlara dijital ikiz yanıt vermez, size bildirim gider.</p></section>';
    } else if (t.durum === 'yayinlandi') {
      paylas = '<section class="panel" aria-labelledby="hi-p1"><h2 class="h3" id="hi-p1">Yayınlandı</h2>' + onizlemeHtml(t) +
        (k.geri ? '' : '<div class="hi-btns"><button class="btn warn" type="button" data-a="geri">Yayını geri çek</button></div><p class="note">Geri çekme talebi tek dokunuşla kaydedilir; gönderiyi LinkedIn hesabınızdan da silmeniz gerekir.</p>') + '</section>';
    } else if (t.durum === 'iade') {
      const r = k.iade || {};
      act = '<section class="panel"><h2 class="h3">Geri çevirdiniz</h2><p class="small">' + (r.neden ? 'Neden: <b>' + esc(r.neden) + '</b>' : 'Bu taslak düzeltmeye döndü.') + (r.not ? '<br>Notunuz: ' + esc(r.not) : '') + (r.t ? '<br>' + esc(r.t) : '') + '</p><p class="small muted">Selfnova ekibi geri bildiriminize göre yeni bir taslak hazırlar.</p></section>';
    }

    el.innerHTML =
      '<div><a class="hi-back" href="#icerikler">‹ İçerikler</a></div>' +
      '<div class="vhead"><div class="hi-wrap"><h1 class="h1">' + esc(t.baslik) + '</h1><p class="sub">' + esc(t.kanal) + ' · ' + esc(t.hedefAlan) + (t.tur ? ' · ' + esc(String(t.tur).replace(/-/g, ' ')) : '') + '</p></div>' + SN.durumChip(t.durum) + '</div>' +
      yolculukHtml(t) +
      '<div class="split"><div class="view" style="gap:14px">' +
      '<section class="panel" aria-labelledby="hi-m1"><h2 class="h3" id="hi-m1">Metin</h2>' +
      (kalan.length ? '<p class="note">İşaretli ifadeler kural kartlarına takıldı.</p>' : '') +
      '<div class="prose hi-wrap">' + SN.mark(t.metin, kalan, 'bad') + '</div>' +
      '<div class="hi-sec"><b class="small">Kaynaklar</b>' + kaynakHtml + '</div>' +
      (aciklama ? '<p class="note hi-wrap"><b>Yayında yer alacak not:</b> ' + esc(aciklama) + '</p>' : '') + '</section>' +
      act + paylas + duz +
      '</div><div class="view" style="gap:14px">' + hukukEtik + kayitPanel + '</div></div>';

    /* olaylar */
    const bagla = (a, fn) => { const b = el.querySelector('[data-a="' + a + '"]'); if (b) b.addEventListener('click', fn); };
    bagla('onayla', () => onayModal(t.id));
    bagla('duzelt', () => duzenleAc(el, t.id, sira));
    bagla('iade', () => iadeModal(t.id));
    bagla('geri', () => geriModal(t.id));
    bagla('kopyala', ev => {
      const b = ev.currentTarget;
      kopyala(paylasimMetni(t)).then(ok => {
        SN.toast(ok ? 'Metin kopyalandı. LinkedIn\'de yapıştırıp paylaşın.' : 'Kopyalanamadı; önizlemedeki metni seçip kopyalayın.');
        if (ok && canli(el, sira) && b.isConnected) {
          b.textContent = 'Kopyalandı';
          setTimeout(() => { if (canli(el, sira) && b.isConnected) b.textContent = 'Metni kopyala'; }, 2000);
        }
      });
    });
    bagla('paylastim', () => {
      const T = bul(t.id);
      if (!T || T.durum !== 'onaylandi') { SN.toast('Taslağın durumu değişti.'); SN.render(); return; }
      const url = (el.querySelector('#hi-url') || { value: '' }).value.trim().slice(0, 300);
      const xx = X(); xx.kayit[T.id] = xx.kayit[T.id] || {};
      xx.kayit[T.id].yayin = { t: SN.now(), url: url };
      T.durum = 'yayinlandi';
      SN.log(kim(), 'İçerik paylaşıldı olarak işaretlendi', T.id + ' · ' + T.baslik + (url ? ' · ' + kisa(url, 60) : ''));
      SN.save(); SN.toast('Kaydedildi: yazı yayınlandı olarak işaretlendi.'); SN.render();
    });
  }

  /* Düzelt: metin düzenleme alanı */
  function duzenleAc(el, id, sira) {
    const t = bul(id); const act = el.querySelector('#hi-act');
    if (!t || t.durum !== 'hekimde' || !act) return;
    ui.duzenle = true;
    act.className = 'panel';
    act.innerHTML = '<h2 class="h3">Metni düzeltin</h2>' +
      '<div class="field"><label for="hi-ed">Metin</label><textarea id="hi-ed" style="min-height:280px">' + esc(t.metin) + '</textarea></div>' +
      '<p class="note">Kaydettiğinizde yeni metin kural kartlarıyla ön taramadan geçer, sonra yeniden etik denetime gider. Önceki sürüm kayıtta saklanır.</p>' +
      '<div id="hi-edson" role="alert"></div>' +
      '<div class="hi-btns"><button class="btn primary" type="button" id="hi-kaydet">Kaydet</button><button class="btn" type="button" id="hi-vaz">Vazgeç</button></div>';
    const ta = act.querySelector('#hi-ed'), son = act.querySelector('#hi-edson');
    ta.focus();
    act.querySelector('#hi-vaz').addEventListener('click', () => { ui.duzenle = false; SN.render(); });
    function hata(m) { son.innerHTML = '<p class="hi-err">' + esc(m) + '</p>'; }
    function kaydet(zorla) {
      const T = bul(id);
      if (!T || T.durum !== 'hekimde') { ui.duzenle = false; SN.toast('Taslağın durumu değişti.'); SN.render(); return; }
      const yeni = ta.value.replace(/\r\n/g, '\n').trim(), eski = String(T.metin || '');
      if (!yeni) { hata('Metin boş olamaz.'); return; }
      if (yeni === eski.trim()) { hata('Metinde değişiklik yok. Değiştirmek istemiyorsanız Vazgeç deyin ya da doğrudan Onayla.'); return; }
      const eskiHit = SN.scan(eski).map(h => low(h.ifade)), uyar = [];
      SN.scan(yeni).forEach(h => { if (eskiHit.indexOf(low(h.ifade)) < 0 && !uyar.some(u => low(u.ifade) === low(h.ifade))) uyar.push(h); });
      const kalanIs = ((T.etikSonuc || {}).isaretliIfadeler || []).filter(p => p && yeni.indexOf(p) >= 0);
      if ((uyar.length || kalanIs.length) && !zorla) {
        son.innerHTML = '<div class="hi-flag" style="border-color:var(--orange)"><b class="small" style="color:var(--orange)">Ön tarama uyarısı</b>' +
          uyar.map(u => '<div class="hi-wrap">' + SN.mark(u.ifade, [u.ifade], 'warn') + ' ' + kartMeta(u.ifade) + '</div>').join('') +
          kalanIs.map(p => '<div class="hi-wrap">' + SN.mark(p, [p], 'bad') + ' <span class="muted small">etik ajanın işaretlediği ifade hâlâ metinde</span></div>').join('') +
          '<p class="small">Bu ifadeler reklam sayılabilir. Çıkarmanızı öneririz; yine de kaydederseniz etik denetim sonucu size gösterilir.</p>' +
          '<div class="hi-btns"><button class="btn" type="button" id="hi-duz">Metni düzenle</button><button class="btn warn" type="button" id="hi-zorla">Yine de kaydet</button></div></div>';
        son.querySelector('#hi-duz').addEventListener('click', () => { son.innerHTML = ''; ta.focus(); });
        son.querySelector('#hi-zorla').addEventListener('click', () => kaydet(true));
        return;
      }
      /* durum önce state'e yazılır */
      const xx = X(), k = xx.kayit[T.id] = xx.kayit[T.id] || {};
      if (!k.surumler) { k.surumler = [{ t: 'Taslak', ozet: ozet(eski), kim: 'Selfnova' }]; k.ilkMetin = eski; }
      k.surumler.push({ t: SN.now(), ozet: ozet(yeni), kim: kim() });
      k.duzeltildi = true; k.oncekiEtik = T.etikSonuc || null;
      const og = ogrenilen(T, eski, yeni);
      T.metin = yeni;
      T.hekimDuzeltmesi = { once: eski, sonra: yeni, ogrenilen: og };
      T.durum = 'etik-ajanda';
      T.etikSonuc = { karar: '', isaretliIfadeler: [], not: 'Düzeltmeniz yeniden etik denetimde.' };
      const kurallar = SN.state.kurallar = SN.state.kurallar || [];
      if (!kurallar.some(r => r.kural === og)) kurallar.unshift({ kural: og, kaynak: T.id + ' düzeltmesi', tarih: bugun() });
      xx.kuyruk.push({ k: 'g' + T.id + '-' + Date.now(), tur: 'gecis', id: T.id, den: 'etik-ajanda', hedef: 'hekimde', due: Date.now() + 3000 });
      SN.log(kim(), 'İçerik düzeltildi', T.id + ' · ' + T.baslik + ' · sürüm ' + k.surumler.length + ' · özet #' + ozet(yeni));
      SN.log(kim(), 'Üslup kuralı öğrenildi', kisa(og, 100));
      ui.duzenle = false;
      SN.save(); planla();
      SN.toast('Düzeltmeniz kaydedildi; yeniden etik denetime gönderildi.');
      SN.render();
    }
    act.querySelector('#hi-kaydet').addEventListener('click', () => kaydet(false));
  }
  function ogrenilen(t, eski, yeni) {
    const hd = t.hekimDuzeltmesi;
    if (hd && hd.ogrenilen) return hd.ogrenilen;
    const bol = s => String(s).split(/(?<=[.!?])\s+/).map(x => x.trim()).filter(Boolean);
    const A = bol(eski), B = bol(yeni);
    const sil = A.filter(s => B.indexOf(s) < 0)[0], ek = B.filter(s => A.indexOf(s) < 0)[0];
    if (sil && ek) return '“' + kisa(sil, 70) + '” yerine “' + kisa(ek, 70) + '” gibi bir anlatım tercih edilir.';
    if (sil) return '“' + kisa(sil, 80) + '” gibi cümleler kurulmaz.';
    if (ek) return '“' + kisa(ek, 80) + '” gibi bir cümle eklenir.';
    return 'Sözcük düzeyindeki düzeltmeniz üslup tercihi olarak kaydedildi.';
  }

  function onayModal(id) {
    const t = bul(id); if (!t || t.durum !== 'hekimde') { SN.toast('Taslağın durumu değişti.'); SN.render(); return; }
    const h = SN.hekim(), beyan = ((SN.D.hukuk || {}).onayMetinleri || {}).hekimOnayi || 'Bu içeriği okudum ve sorumluluğunu üstleniyorum.';
    const kamu = /kamu|devlet/i.test(h.kurumTuru || '') && h.kurum && String(t.metin || '').indexOf(h.kurum) >= 0;
    const box = SN.modal(
      '<div class="mhead"><h2 class="h2">Onay beyanı</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
      '<p class="small muted hi-wrap">' + esc(t.baslik) + '</p>' +
      '<div class="seal hi-wrap">' + esc(beyan) + '</div>' +
      '<label class="check"><input type="checkbox" id="hi-c1"><span>Yukarıdaki beyanı okudum; metni ve kaynakları inceledim, onaylıyorum.</span></label>' +
      (kamu ? '<label class="check"><input type="checkbox" id="hi-c2"><span>Metinde kurum adı geçiyor; kurumumdan gerekli izni aldım. İzinsiz kurum adı kullanımı kamu görevlilerinde disiplin sorumluluğu doğurabilir.</span></label>' : '') +
      '<p class="note">Onay kaydı değiştirilemez: kim, ne zaman ve hangi metin sürümü kaydedilir. Sonradan değişiklik gerekirse size yeniden sorulur.</p>' +
      '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn primary" id="hi-ok" type="button" disabled>Onaylıyorum</button></div>');
    const c1 = box.querySelector('#hi-c1'), c2 = box.querySelector('#hi-c2'), ok = box.querySelector('#hi-ok');
    const sync = () => { ok.disabled = !(c1.checked && (!c2 || c2.checked)); };
    c1.addEventListener('change', sync); if (c2) c2.addEventListener('change', sync);
    ok.addEventListener('click', () => {
      const T = bul(id);
      if (!T || T.durum !== 'hekimde') { SN.closeModal(); SN.toast('Taslağın durumu değişti.'); SN.render(); return; }
      if (ok.disabled) return;
      const xx = X(), k = xx.kayit[T.id] = xx.kayit[T.id] || {};
      k.onay = { kim: kim(), t: SN.now(), hash: ozet(T.metin), kelime: kelime(T.metin), surum: (k.surumler || []).length || 1, kurumIzni: !!c2 };
      T.durum = 'onaylandi';
      SN.log(kim(), 'İçerik onaylandı', T.id + ' · ' + T.baslik + ' · sürüm ' + k.onay.surum + ' · özet #' + k.onay.hash);
      SN.save(); SN.closeModal(); SN.toast('Onayınız kaydedildi. Şimdi LinkedIn\'de paylaşabilirsiniz.'); SN.render();
    });
  }
  function iadeModal(id) {
    const t = bul(id); if (!t || t.durum !== 'hekimde') { SN.toast('Taslağın durumu değişti.'); SN.render(); return; }
    const nedenler = [['konu', 'Konu uygun değil'], ['uslup', 'Üslup benim değil'], ['bilgi', 'Bilgi hatalı'], ['diger', 'Diğer']];
    const box = SN.modal(
      '<div class="mhead"><h2 class="h2">Taslağı geri çevir</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
      '<p class="small muted hi-wrap">' + esc(t.baslik) + '</p>' +
      '<fieldset style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:8px"><legend class="small" style="font-weight:600;margin-bottom:6px">Neden?</legend>' +
      nedenler.map(n => '<label class="hi-opt"><input type="radio" name="hi-neden" value="' + n[0] + '"><span>' + n[1] + '</span></label>').join('') + '</fieldset>' +
      '<div class="field"><label for="hi-in">Not (bilgi hatalıysa ve “diğer” seçildiyse zorunlu)</label><textarea id="hi-in" rows="3" maxlength="400" style="min-height:84px"></textarea></div>' +
      '<div id="hi-ier" role="alert"></div>' +
      '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn warn" id="hi-ig" type="button">Geri çevir</button></div>');
    box.querySelector('#hi-ig').addEventListener('click', () => {
      const r = box.querySelector('input[name="hi-neden"]:checked'), not = box.querySelector('#hi-in').value.trim();
      const er = box.querySelector('#hi-ier');
      if (!r) { er.innerHTML = '<p class="hi-err">Lütfen bir neden seçin.</p>'; return; }
      if ((r.value === 'diger' || r.value === 'bilgi') && !not) { er.innerHTML = '<p class="hi-err">Bu neden için kısa bir not yazın; ekip neyi düzelteceğini bilmeli.</p>'; return; }
      const T = bul(id);
      if (!T || T.durum !== 'hekimde') { SN.closeModal(); SN.toast('Taslağın durumu değişti.'); SN.render(); return; }
      const ad = nedenler.find(n => n[0] === r.value)[1];
      const xx = X(), k = xx.kayit[T.id] = xx.kayit[T.id] || {};
      k.iade = { neden: ad, not: not, t: SN.now() };
      T.durum = 'iade'; T.iadeGerekce = ad + (not ? ' · ' + not : '');
      SN.log(kim(), 'Taslak geri çevrildi', T.id + ' · ' + T.baslik + ' · ' + ad + (not ? ' · ' + kisa(not, 80) : ''));
      SN.save(); SN.closeModal(); SN.toast('Taslak geri çevrildi; ekip yeni bir taslak hazırlayacak.'); SN.render();
    });
  }
  function geriModal(id) {
    const t = bul(id); if (!t || t.durum !== 'yayinlandi') return;
    const box = SN.modal(
      '<div class="mhead"><h2 class="h2">Yayını geri çek</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
      '<p class="small hi-wrap">“' + esc(t.baslik) + '” için kaldırma talebi kaydedilir. Gönderiyi LinkedIn hesabınızdan da silmeniz gerekir; Selfnova sizin hesabınızdan gönderi silmez.</p>' +
      '<p class="note">Onay ve yayın kayıtları değişmez; geri çekme ayrı bir kayıt olarak eklenir.</p>' +
      '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn warn" id="hi-gk" type="button">Geri çek</button></div>');
    box.querySelector('#hi-gk').addEventListener('click', () => {
      const xx = X(), k = xx.kayit[id] = xx.kayit[id] || {};
      if (k.geri) { SN.closeModal(); return; }
      k.geri = SN.now();
      SN.log(kim(), 'Yayından kaldırma talebi', id + ' · ' + t.baslik);
      SN.save(); SN.closeModal(); SN.toast('Kaldırma talebiniz kaydedildi. Gönderiyi LinkedIn\'den de silin.'); SN.render();
    });
  }

  SN.register('icerikler', {
    title: 'İçerikler', order: 50, icon: 'icerikler', roles: ['hekim'],
    badge: () => { gecikmisleriIsle(); return sayac(); },
    render: function (el, param) {
      const sira = ++seq; ui.duzenle = false;
      hazirla();
      if (param) detayCiz(el, param, sira); else listeCiz(el);
      el.addEventListener('click', ev => {
        const b = ev.target.closest('[data-a="yeni"]');
        if (b && el.contains(b)) yeniKonuModal({});
      });
    }
  });

  /* ---------- rota: brif ---------- */
  const BRIF_GRUP = [['ulusal', 'Ulusal gelişmeler'], ['uluslararasi', 'Uluslararası gelişmeler'], ['yayin', 'Yeni yayınlar']];
  SN.register('brif', {
    title: 'Haftalık brif', short: 'Brif', order: 60, icon: 'brif', roles: ['hekim'],
    render: function (el) {
      seq++; ui.duzenle = false; hazirla();
      const x = X(), b = x.bildirim;
      const maddeler = ((SN.D.tanima || {}).brifOrnegi || {}).maddeler || [];
      const gunKucuk = low(b.gun);
      let govde = '';
      BRIF_GRUP.forEach(g => {
        const liste = maddeler.map((m, i) => ({ m: m, i: i })).filter(o => o.m.tur === g[0]);
        if (!liste.length) return;
        govde += '<section class="hi-sec" aria-labelledby="hi-g-' + g[0] + '"><h2 class="h2" id="hi-g-' + g[0] + '">' + g[1] + '</h2>' +
          liste.map(o => {
            const ilgisiz = !!x.brif.ilgisiz[o.i], istek = !!x.brif.istek[o.i];
            return '<article class="panel' + (ilgisiz ? ' hi-fade' : '') + '"><h3 class="h3 hi-wrap">' + esc(o.m.baslik) + '</h3>' +
              '<p class="small hi-wrap">' + esc(o.m.ozet) + '</p>' +
              '<p class="small hi-wrap"><b>Neden önemli:</b> ' + esc(o.m.neden) + '</p>' +
              '<div class="hi-btns">' +
              (istek ? '<span class="chip ok" style="align-self:center">Yazı istendi</span><a class="btn ghost" href="#icerikler">İçeriklerde izle</a>' :
                '<button class="btn primary" type="button" data-a="yazi" data-i="' + o.i + '"' + (ilgisiz ? ' disabled' : '') + '>Bundan yazı çıkar</button>') +
              '<button class="btn" type="button" data-a="ilgisiz" data-i="' + o.i + '" aria-pressed="' + ilgisiz + '">' + (ilgisiz ? 'Geri al' : 'İlgimi çekmiyor') + '</button></div>' +
              (ilgisiz ? '<p class="note">Tercihiniz kaydedildi; benzer maddeler daha az gelir.</p>' : '') + '</article>';
          }).join('') + '</section>';
      });
      el.innerHTML =
        '<div class="vhead"><div><h1 class="h1">Haftalık brif</h1><p class="sub">Alanlarınıza göre seçilmiş gelişmeler. İki dakikada okunur; brif ve bekleyen taslaklarınız tek mesajda gelir.</p></div></div>' +
        '<section class="panel blue" aria-labelledby="hi-wh"><h2 class="h3" id="hi-wh">Brif her ' + esc(gunKucuk) + ' WhatsApp\'tan da gönderilir</h2>' +
        '<label class="check"><input type="checkbox" id="hi-wa"' + (b.waBrif ? ' checked' : '') + '><span>WhatsApp\'tan da gönderilsin</span></label>' +
        '<div class="field" style="max-width:260px"><label for="hi-gun">Gönderim günü</label><select class="in" id="hi-gun"' + (b.waBrif ? '' : ' disabled') + '>' +
        GUNLER.map(g => '<option' + (g === b.gun ? ' selected' : '') + '>' + g + '</option>').join('') + '</select></div>' +
        '<p class="note">E-posta ile her zaman gelir. Tercihleri Hesap ve onaylar ekranından da değiştirebilirsiniz.</p></section>' +
        (govde || '<div class="empty">Bu hafta için brif maddesi yok. Yeni gelişmeler olduğunda burada görünür.</div>');

      el.addEventListener('click', ev => {
        const bt = ev.target.closest('[data-a]'); if (!bt || !el.contains(bt)) return;
        const i = +bt.dataset.i, xx = X();
        if (bt.dataset.a === 'yazi') {
          const m = maddeler[i]; if (!m) return;
          yeniKonuModal({ alan: alanTahmin(m.baslik + ' ' + m.ozet), not: 'Brif maddesi: ' + kisa(m.baslik, 120), brifKey: i });
        } else if (bt.dataset.a === 'ilgisiz') {
          const m = maddeler[i]; if (!m) return;
          if (xx.brif.ilgisiz[i]) { delete xx.brif.ilgisiz[i]; SN.log(kim(), 'Brif tercihi geri alındı', kisa(m.baslik, 80)); SN.toast('Tercih geri alındı.'); }
          else { xx.brif.ilgisiz[i] = true; SN.log(kim(), 'Brif tercihi: ilgimi çekmiyor', kisa(m.baslik, 80)); SN.toast('Tercihiniz kaydedildi; benzer maddeler daha az gelir.'); }
          SN.save();
          const y = window.scrollY; SN.render(); window.scrollTo(0, y);
        }
      });
      el.addEventListener('change', ev => {
        const xx = X(), bb = xx.bildirim;
        if (ev.target.id === 'hi-wa') {
          bb.waBrif = ev.target.checked;
          SN.log(kim(), 'Bildirim tercihi', 'WhatsApp brifi ' + (bb.waBrif ? 'açıldı · ' + bb.gun : 'kapatıldı'));
          SN.save(); SN.toast(bb.waBrif ? 'WhatsApp brifi açıldı: her ' + low(bb.gun) + '.' : 'WhatsApp brifi kapatıldı.');
          const y = window.scrollY; SN.render(); window.scrollTo(0, y);
        } else if (ev.target.id === 'hi-gun') {
          bb.gun = ev.target.value;
          SN.log(kim(), 'Bildirim tercihi', 'Brif günü: ' + bb.gun);
          SN.save(); SN.toast('Brif günü ' + bb.gun + ' olarak kaydedildi.');
          const y = window.scrollY; SN.render(); window.scrollTo(0, y);
        }
      });
    }
  });

  /* ---------- rota: hesap ---------- */
  const HESAPLAR = {
    linkedin: { ad: 'LinkedIn', not: 'Onayladığınız yazıların paylaşımı ve profil bilgileriniz için.' },
    instagram: { ad: 'Instagram', not: 'Profil bilgilerinizin okunması için. Pilot aşamasında görsel paylaşımı kapalıdır.' }
  };
  function gecmisSatirlari() {
    const k = kim();
    const gercek = (SN.state.log || []).filter(l => l.kim === k).map(l => ({ t: l.t, eylem: l.eylem, detay: l.detay }));
    const tohum = [];
    taslaklar().forEach(t => {
      const s = TOHUM[t.id]; if (!s) return;
      const kayit = X().kayit[t.id] || {};
      if (s.yayin && t.durum === 'yayinlandi' && !kayit.yayin) tohum.push({ t: s.yayin, eylem: 'İçerik paylaşıldı olarak işaretlendi', detay: t.id + ' · ' + t.baslik });
      if (s.onay && !kayit.onay && ['onaylandi', 'yayinlandi'].indexOf(t.durum) >= 0) tohum.push({ t: s.onay, eylem: 'İçerik onaylandı', detay: t.id + ' · ' + t.baslik + ' · özet #' + ozet(t.metin) });
    });
    const ay = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    const gun = r => { const m = /^(\d+)\s+(\S+)/.exec(r.t); return m ? ay.indexOf(m[2]) * 40 + (+m[1]) : 0; };
    tohum.sort((a, b) => gun(b) - gun(a));
    return gercek.concat(tohum);
  }
  function hesapCiz(el) {
    const x = X(), H = x.hesap, B = x.bildirim, hk = SN.D.hukuk || {}, om = hk.onayMetinleri || {};
    const gec = gecmisSatirlari();
    const kural = SN.state.kurallar || [];
    const talepAd = { kopya: 'Veri kopyası talebi', silme: 'Hesap silme talebi' };
    const aktifSilme = H.talepler.some(q => q.tur === 'silme' && q.durum === 'Alındı');
    const aktifKopya = H.talepler.some(q => q.tur === 'kopya' && q.durum === 'Alındı');
    el.innerHTML =
      '<div class="vhead"><div><h1 class="h1">Hesap ve onaylar</h1><p class="sub">Onay kayıtlarınız, rızalarınız, verileriniz ve bağlı hesaplarınız burada. Her değişiklik kayda geçer.</p></div></div>' +

      '<section class="panel" aria-labelledby="hi-h1"><h2 class="h2" id="hi-h1">Onay kayıtlarım</h2>' +
      '<p class="small muted">Onay, düzeltme ve rıza eylemleriniz. Kayıtlar değiştirilemez; saklama süresi sözleşmede belirtilir.</p>' +
      (gec.length ? '<div>' + gec.map(l => '<div class="hi-log"><div class="t">' + esc(l.t) + '</div><div class="hi-wrap"><b>' + esc(l.eylem) + '</b>' + (l.detay ? '<div class="muted small">' + esc(l.detay) + '</div>' : '') + '</div></div>').join('') + '</div>' :
        '<div class="empty">Henüz kayıt yok. Bir yazıyı onayladığınızda ya da düzelttiğinizde burada görünür.</div>') + '</section>' +

      '<section class="panel" aria-labelledby="hi-h2"><h2 class="h2" id="hi-h2">Rızalarım</h2>' +
      '<div class="hi-row"><div class="grow"><b>Aydınlatma metni</b><div class="small muted">Okundu · ' + esc(H.aydinlatma) + '</div></div></div>' +
      '<details><summary>Aydınlatma metninin özeti</summary><p class="small hi-wrap" style="margin-top:8px">' + esc(om.kvkkAydinlatmaOzeti || '') + '</p></details>' +
      '<div class="hi-row"><div class="grow"><b>Dijital ikiz için açık rıza</b><div class="small muted">' +
      (H.riza.acik ? 'Verildi · ' + esc(H.riza.t) : 'Geri alındı · ' + esc(H.riza.t) + ' · yeni taslak hazırlanmaz') + '</div></div>' +
      '<div class="row"><span class="chip ' + (H.riza.acik ? 'ok' : 'bad') + '">' + (H.riza.acik ? 'Rıza var' : 'Rıza yok') + '</span>' +
      (H.riza.acik ? '<button class="btn warn" type="button" data-a="riza-al">Rızamı geri al</button>' : '<button class="btn primary" type="button" data-a="riza-ver">Yeniden rıza ver</button>') + '</div></div>' +
      '<details><summary>Açık rıza metni</summary><p class="small hi-wrap" style="margin-top:8px">' + esc(om.acikRiza || '') + '</p></details></section>' +

      '<section class="panel" aria-labelledby="hi-h3"><h2 class="h2" id="hi-h3">Verilerim</h2>' +
      '<p class="small muted">KVKK m.11 kapsamındaki haklarınızı buradan kullanabilirsiniz. Talepler yazılı yanıtlanır.</p>' +
      '<div class="hi-btns"><button class="btn" type="button" data-a="kopya"' + (aktifKopya ? ' disabled' : '') + '>Verilerimin kopyasını iste</button>' +
      '<button class="btn warn" type="button" data-a="silme"' + (aktifSilme ? ' disabled' : '') + '>Hesabımı sil</button></div>' +
      (H.talepler.length ? '<div role="status">' + H.talepler.map((q, i) => '<div class="hi-row"><div class="grow"><b>' + esc(talepAd[q.tur] || q.tur) + '</b><div class="small muted">' + esc(q.t) + '</div></div><div class="row"><span class="chip ' + (q.durum === 'Alındı' ? 'info' : '') + '">' + esc(q.durum) + '</span>' +
        (q.tur === 'silme' && q.durum === 'Alındı' ? '<button class="btn ghost" type="button" data-a="talep-geri" data-i="' + i + '">Talebi geri çek</button>' : '') + '</div></div>').join('') + '</div>' : '') + '</section>' +

      '<section class="panel" aria-labelledby="hi-h4"><h2 class="h2" id="hi-h4">Bağlı hesaplar</h2>' +
      '<p class="small muted">Yalnız kendi profilinizi okuma ve onayladığınız içeriği paylaşma izni istenir. Mesajlarınıza ve bağlantı listenize erişilmez.</p>' +
      Object.keys(HESAPLAR).map(id => {
        const bg = H.bagli[id];
        return '<div class="hi-row"><div class="grow"><b>' + HESAPLAR[id].ad + '</b><div class="small muted">' + esc(bg ? 'Bağlandı · ' + bg.t : HESAPLAR[id].not) + '</div></div><div class="row"><span class="chip ' + (bg ? 'ok' : '') + '">' + (bg ? 'Bağlı' : 'Bağlı değil') + '</span>' +
          (bg ? '<button class="btn ghost" type="button" data-a="ayir" data-h="' + id + '">Bağlantıyı kaldır</button>' : '<button class="btn primary" type="button" data-a="bagla" data-h="' + id + '">Bağla</button>') + '</div></div>';
      }).join('') + '</section>' +

      '<section class="panel" aria-labelledby="hi-h5"><h2 class="h2" id="hi-h5">Bildirim tercihleri</h2>' +
      '<div class="grid2"><fieldset style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:8px"><legend class="h3" style="margin-bottom:8px">E-posta</legend>' +
      '<label class="check"><input type="checkbox" data-b="epostaTaslak"' + (B.epostaTaslak ? ' checked' : '') + '><span>Onayımı bekleyen taslak olduğunda</span></label>' +
      '<label class="check"><input type="checkbox" data-b="epostaBrif"' + (B.epostaBrif ? ' checked' : '') + '><span>Haftalık brif</span></label></fieldset>' +
      '<fieldset style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:8px"><legend class="h3" style="margin-bottom:8px">WhatsApp</legend>' +
      '<label class="check"><input type="checkbox" data-b="waBrif"' + (B.waBrif ? ' checked' : '') + '><span>Haftalık brif ve bekleyen taslaklar tek mesajda (' + esc(low(B.gun)) + ')</span></label>' +
      '<label class="check"><input type="checkbox" data-b="waTaslak"' + (B.waTaslak ? ' checked' : '') + '><span>Yeni taslak hazır olduğunda</span></label></fieldset></div>' +
      '<div class="field" style="max-width:260px"><label for="hi-bgun">Haftalık gönderim günü</label><select class="in" id="hi-bgun">' + GUNLER.map(g => '<option' + (g === B.gun ? ' selected' : '') + '>' + g + '</option>').join('') + '</select></div></section>' +

      '<section class="panel" aria-labelledby="hi-h6"><h2 class="h2" id="hi-h6">Sistemin sizden öğrendikleri</h2>' +
      '<p class="small muted">Düzeltmelerinizden çıkarılan üslup kuralları. Doğru bulmadığınız bir kuralı kaldırabilirsiniz.</p>' +
      (kural.length ? '<div>' + kural.map((r, i) => '<div class="hi-row"><div class="grow hi-wrap"><span>' + esc(r.kural) + '</span><div class="small muted">' + esc(r.kaynak || '') + (r.tarih ? ' · ' + esc(r.tarih) : '') + '</div></div><button class="btn ghost" type="button" data-a="kural-sil" data-i="' + i + '">Kaldır</button></div>').join('') + '</div>' :
        '<div class="empty">Henüz öğrenilen kural yok. Bir yazıyı düzelttiğinizde sistem tercihinizi buraya yazar.</div>') + '</section>';
  }
  function tamamla(box, fn) { /* modal hâlâ aynı pencereyse kapatır */
    const m = document.getElementById('modal');
    if (m && !m.hidden && m.firstChild === box) SN.closeModal();
    if (fn) fn();
  }
  function hesapOlay(el, sira) {
    el.addEventListener('click', ev => {
      const bt = ev.target.closest('[data-a]'); if (!bt || !el.contains(bt)) return;
      const a = bt.dataset.a, x = X(), H = x.hesap;
      if (a === 'riza-al') {
        const box = SN.modal(
          '<div class="mhead"><h2 class="h2">Açık rızanızı geri alıyorsunuz</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
          '<ul class="hi-ul small"><li>Üslubunuzu öğrenen dijital ikiz silinir.</li><li>Yeni taslak hazırlanmaz.</li><li>Önceden onayladığınız yazılar ve onay kayıtlarınız etkilenmez.</li><li>İstediğiniz zaman yeniden rıza verebilirsiniz.</li></ul>' +
          '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn warn" id="hi-r1" type="button">Rızamı geri alıyorum</button></div>');
        box.querySelector('#hi-r1').addEventListener('click', () => {
          H.riza = { acik: false, t: SN.now() };
          SN.log(kim(), 'Açık rıza geri alındı', 'Dijital ikiz için açık rıza');
          SN.save(); SN.closeModal(); SN.toast('Rızanız geri alındı. Dijital ikizinizin silinmesi talebi kaydedildi.'); SN.render();
        });
      } else if (a === 'riza-ver') {
        const box = SN.modal(
          '<div class="mhead"><h2 class="h2">Açık rıza</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
          '<div class="seal hi-wrap">' + esc(((SN.D.hukuk || {}).onayMetinleri || {}).acikRiza || '') + '</div>' +
          '<label class="check"><input type="checkbox" id="hi-r2"><span>Metni okudum, rıza veriyorum.</span></label>' +
          '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn primary" id="hi-r3" type="button" disabled>Rıza veriyorum</button></div>');
        const c = box.querySelector('#hi-r2'), ok = box.querySelector('#hi-r3');
        c.addEventListener('change', () => { ok.disabled = !c.checked; });
        ok.addEventListener('click', () => {
          if (ok.disabled) return;
          H.riza = { acik: true, t: SN.now() };
          SN.log(kim(), 'Açık rıza verildi', 'Dijital ikiz için açık rıza');
          SN.save(); SN.closeModal(); SN.toast('Rızanız kaydedildi.'); SN.render();
        });
      } else if (a === 'kopya') {
        const box = SN.modal(
          '<div class="mhead"><h2 class="h2">Verilerimin kopyasını iste</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
          '<p class="small">Profiliniz, yüklediğiniz dosyalardan çıkarılan bilgiler, taslaklarınız ve onay kayıtlarınız tek dosyada hazırlanır. Talebiniz yazılı olarak yanıtlanır; kopya e-posta adresinize gönderilir.</p>' +
          '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn primary" id="hi-v1" type="button">Talebi gönder</button></div>');
        box.querySelector('#hi-v1').addEventListener('click', () => {
          H.talepler.unshift({ tur: 'kopya', t: SN.now(), durum: 'Alındı' });
          SN.log(kim(), 'Veri kopyası talebi', 'KVKK m.11 kapsamında');
          SN.save(); SN.closeModal(); SN.toast('Talebiniz alındı. Yanıt e-postayla iletilecek.'); SN.render();
        });
      } else if (a === 'silme') {
        const box = SN.modal(
          '<div class="mhead"><h2 class="h2">Hesabımı sil</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
          '<ul class="hi-ul small"><li>Profiliniz, dijital ikiziniz ve taslaklarınız silinmek üzere talep edilir.</li><li>Yasal saklama gerektiren onay kayıtları silinmeyebilir; bu konuda size yazılı bilgi verilir.</li><li>Talebi sonuçlanana kadar geri çekebilirsiniz.</li></ul>' +
          '<label class="check"><input type="checkbox" id="hi-s1"><span>Hesabımın silinmesini talep ettiğimi anlıyorum.</span></label>' +
          '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn warn" id="hi-s2" type="button" disabled>Silme talebi gönder</button></div>');
        const c = box.querySelector('#hi-s1'), ok = box.querySelector('#hi-s2');
        c.addEventListener('change', () => { ok.disabled = !c.checked; });
        ok.addEventListener('click', () => {
          if (ok.disabled) return;
          H.talepler.unshift({ tur: 'silme', t: SN.now(), durum: 'Alındı' });
          SN.log(kim(), 'Hesap silme talebi', 'KVKK kapsamında');
          SN.save(); SN.closeModal(); SN.toast('Silme talebiniz alındı. Sonuç e-postayla bildirilecek.'); SN.render();
        });
      } else if (a === 'talep-geri') {
        const q = H.talepler[+bt.dataset.i];
        if (q && q.durum === 'Alındı') {
          q.durum = 'Geri çekildi';
          SN.log(kim(), 'Talep geri çekildi', q.tur === 'silme' ? 'Hesap silme talebi' : 'Veri kopyası talebi');
          SN.save(); SN.toast('Talebiniz geri çekildi.'); SN.render();
        }
      } else if (a === 'bagla') {
        const id = bt.dataset.h, ad = (HESAPLAR[id] || {}).ad; if (!ad) return;
        const box = SN.modal(
          '<div class="mhead"><h2 class="h2">' + esc(ad) + ' izin isteği</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
          '<p class="small">Selfnova şu izinleri ister:</p>' +
          '<ul class="hi-ul small"><li><b>Yalnız kendi profilinizi okuma:</b> ad, unvan, kurum ve herkese açık gönderileriniz.</li><li><b>Onayladığınız içeriği paylaşma:</b> yalnız siz onayladıktan sonra, sizin adınıza. Pilot aşamasında paylaşımı siz yaparsınız.</li></ul>' +
          '<p class="note">Mesajlarınıza, bağlantı listenize ve başka kişilerin profillerine erişilmez. İzni istediğiniz zaman kaldırabilirsiniz.</p>' +
          '<div id="hi-bs" role="status"></div>' +
          '<div class="hi-btns"><button class="btn" data-close type="button">İzin verme</button><button class="btn primary" id="hi-b1" type="button">İzin ver</button></div>');
        const ok = box.querySelector('#hi-b1');
        ok.addEventListener('click', () => {
          ok.disabled = true;
          box.querySelector('#hi-bs').innerHTML = '<p class="row"><span class="spin" aria-hidden="true"></span><span>' + esc(ad) + ' ile bağlantı kuruluyor…</span></p>';
          SN.wait(1400).then(() => {
            const xx = X();
            xx.hesap.bagli[id] = { t: SN.now() };           /* durum önce state'e */
            SN.log(kim(), 'Hesap bağlandı', ad + ' · profil okuma ve onaylı içerik paylaşma izni');
            SN.save();
            tamamla(box, () => { SN.toast(ad + ' hesabınız bağlandı.'); yenile(); });
          });
        });
      } else if (a === 'ayir') {
        const id = bt.dataset.h, ad = (HESAPLAR[id] || {}).ad; if (!ad) return;
        const box = SN.modal(
          '<div class="mhead"><h2 class="h2">' + esc(ad) + ' bağlantısını kaldır</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
          '<p class="small">Selfnova ' + esc(ad) + ' profilinizi okumayı bırakır. Daha önce paylaştığınız gönderiler etkilenmez.</p>' +
          '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn warn" id="hi-b2" type="button">Bağlantıyı kaldır</button></div>');
        box.querySelector('#hi-b2').addEventListener('click', () => {
          delete X().hesap.bagli[id];
          SN.log(kim(), 'Hesap bağlantısı kaldırıldı', ad);
          SN.save(); SN.closeModal(); SN.toast(ad + ' bağlantısı kaldırıldı.'); SN.render();
        });
      } else if (a === 'kural-sil') {
        const i = +bt.dataset.i, r = (SN.state.kurallar || [])[i]; if (!r) return;
        const box = SN.modal(
          '<div class="mhead"><h2 class="h2">Kuralı kaldır</h2><button class="btn ghost" data-close type="button">Kapat</button></div>' +
          '<p class="small hi-wrap">“' + esc(r.kural) + '”</p><p class="note">Bu kural sonraki taslaklarda uygulanmaz. Kaldırma kayda geçer.</p>' +
          '<div class="hi-btns"><button class="btn" data-close type="button">Vazgeç</button><button class="btn warn" id="hi-k1" type="button">Kaldır</button></div>');
        box.querySelector('#hi-k1').addEventListener('click', () => {
          const cur = SN.state.kurallar || [], j = cur.indexOf(r);
          if (j >= 0) cur.splice(j, 1);
          SN.log(kim(), 'Üslup kuralı kaldırıldı', kisa(r.kural, 100));
          SN.save(); SN.closeModal(); SN.toast('Kural kaldırıldı.'); SN.render();
        });
      }
    });
    el.addEventListener('change', ev => {
      const t = ev.target, B = X().bildirim;
      if (t.dataset && t.dataset.b && Object.prototype.hasOwnProperty.call(B, t.dataset.b)) {
        const ad = { epostaTaslak: 'E-posta: bekleyen taslak', epostaBrif: 'E-posta: haftalık brif', waBrif: 'WhatsApp: haftalık brif', waTaslak: 'WhatsApp: yeni taslak' }[t.dataset.b];
        B[t.dataset.b] = t.checked;
        SN.log(kim(), 'Bildirim tercihi', ad + ' ' + (t.checked ? 'açıldı' : 'kapatıldı'));
        SN.save(); SN.toast('Tercihiniz kaydedildi.');
        if (t.dataset.b === 'waBrif') { const y = window.scrollY; SN.render(); window.scrollTo(0, y); }
      } else if (t.id === 'hi-bgun') {
        B.gun = t.value;
        SN.log(kim(), 'Bildirim tercihi', 'Haftalık gönderim günü: ' + B.gun);
        SN.save(); SN.toast('Gönderim günü ' + B.gun + ' olarak kaydedildi.');
        const y = window.scrollY; SN.render(); window.scrollTo(0, y);
      }
    });
  }

  SN.register('hesap', {
    title: 'Hesap ve onaylar', short: 'Hesap', order: 90, icon: 'hesap', roles: ['hekim'],
    render: function (el) {
      const sira = ++seq; ui.duzenle = false; hazirla();
      hesapCiz(el);
      hesapOlay(el, sira);
    }
  });
})();
