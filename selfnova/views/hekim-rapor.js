/* Hekim ekranları: Başlangıç (profil, tarama) ve AI Score raporu.
   Rotalar: #baslangic, #rapor. Kalıcı alan: state.x_baslangic, state.geriBildirim (çekirdekte var). */
(function () {
  'use strict';

  /* ---------- stil ---------- */
  if (!document.getElementById('css-hekim-rapor')) {
    const st = document.createElement('style');
    st.id = 'css-hekim-rapor';
    st.textContent = [
      '.rp-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px}',
      '.rp-form .rp-full{grid-column:1/-1}',
      '.rp-err{color:var(--red);font-size:13px;font-weight:600}',
      '.rp-kvkk{font-size:13.5px;line-height:1.6;color:var(--soft);background:var(--surface2);border:1px solid var(--line);border-radius:10px;padding:10px 12px}',
      '.rp-src{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px solid var(--line)}',
      '.rp-src:last-child{border-bottom:0}',
      '.rp-src .rp-ic{width:16px;height:16px;flex:none;margin-top:3px;display:flex;align-items:center;justify-content:center}',
      '.rp-src .rp-w{opacity:.55}',
      '.rp-tool{display:flex;flex-direction:column;gap:5px;padding:10px 0;border-bottom:1px solid var(--line)}',
      '.rp-tool:last-child{border-bottom:0}',
      '.rp-q{font-size:13.5px;color:var(--soft);min-height:2.9em}',
      '.rp-sc{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;padding:8px 10px;border-radius:10px;border:1px solid transparent}',
      '.rp-sc.on{background:var(--blueBg);border-color:var(--blue)}',
      '.rp-sc b{font-family:Figtree,sans-serif}',
      '.rp-sc .rp-r{font-size:12.5px;color:var(--soft)}',
      '.rp-sc .rp-d{flex-basis:100%;font-size:13px;color:var(--soft)}',
      '.list>.rp-dim{display:flex;flex-direction:column;gap:6px;width:100%;min-height:44px;padding:12px 4px}',
      '.rp-dim .rp-top{display:flex;justify-content:space-between;align-items:baseline;gap:10px}',
      '.rp-dim .rp-pt{font-family:Figtree,sans-serif;font-weight:600;white-space:nowrap}',
      '.rp-find{border:1px solid var(--line);border-left-width:4px;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;background:var(--surface)}',
      '.rp-find.hatali{border-left-color:var(--red);background:var(--redBg)}',
      '.rp-find.eksik{border-left-color:var(--orange)}',
      '.rp-find.firsat{border-left-color:var(--blue)}',
      '.rp-find.guclu{border-left-color:var(--green)}',
      '.rp-dots{display:inline-flex;gap:4px}',
      '.rp-dots i{width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--soft);display:block}',
      '.rp-dots i.f{box-shadow:none;background:var(--soft)}',
      '.rp-dots.dogru i.f{background:var(--green)}',
      '.rp-dots.eksik i.f{background:var(--orange)}',
      '.rp-dots.hatali i.f{background:var(--red)}',
      '.rp-cell{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:64px;min-height:46px;padding:5px 8px;border-radius:10px;border:1px solid var(--line);background:var(--surface2);color:var(--ink);font:600 12px Inter,sans-serif;cursor:pointer}',
      '.rp-cell:hover{border-color:var(--blue)}',
      '.rp-cell:focus-visible{outline:2px solid var(--blue);outline-offset:2px}',
      '.rp-cell.rp-none{cursor:default;color:var(--soft);font-weight:500}',
      '.rp-grid th.c,.rp-grid td.c{text-align:center}',
      '.rp-grid td{vertical-align:middle}',
      '.rp-mob{display:none}',
      '.rp-mq{padding:12px 0;border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:8px}',
      '.rp-mq:last-child{border-bottom:0}',
      '.rp-mq .row{flex-wrap:nowrap;gap:6px}',
      '.rp-mq .rp-cell{flex:1 1 0;min-width:0}',
      '.rp-leg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:var(--soft);align-items:center}',
      '.rp-leg span{display:inline-flex;gap:6px;align-items:center}',
      '.rp-jump{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}',
      '.rp-jump .btn{flex:none;min-height:38px;font-size:13px;padding:6px 12px}',
      '.rp-ghost{border:1px dashed var(--line);border-radius:12px;padding:12px;color:var(--soft);text-align:center;background:var(--surface2)}',
      '.rp-ev li{margin:4px 0}',
      '.rp-top3{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1.25fr) minmax(0,1fr);gap:12px;align-items:stretch}',
      '.rp-top3 .rp-hero{justify-content:center}.rp-top3 .gauge{max-width:250px;width:100%}',
      '.rp-band{display:flex;gap:3px;width:100%}.rp-band span{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10.5px;font-weight:600;color:var(--soft);padding:4px 1px;border-radius:7px}.rp-band span.on{background:var(--surface2);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}.rp-band i{display:block;width:100%;height:5px;border-radius:3px}.rp-band small{font-weight:500;font-size:9.5px}',
      '.rp-bars{display:flex;flex-direction:column;gap:2px}',
      '.rp-brow{display:grid;grid-template-columns:minmax(96px,34%) minmax(0,1fr) 28px 92px;gap:8px;align-items:center;border:0;background:none;padding:6px 4px;border-radius:8px;font:inherit;color:inherit;text-align:left;cursor:pointer}.rp-brow:hover{background:var(--surface2)}',
      '.rp-bl{font-size:13px;font-weight:600;line-height:1.25}.rp-bt{height:14px;border-radius:4px;background:var(--line);overflow:hidden}.rp-bt i{display:block;height:100%;border-radius:4px}.rp-bv{font:700 14px Figtree,sans-serif;text-align:right}.rp-bp{font-size:11.5px;color:var(--soft);text-align:right;white-space:nowrap}',
      '.rp-sum{display:flex;justify-content:space-between;border-top:1px solid var(--line);padding:8px 4px 0;font-size:13.5px}',
      '.rp-tools{display:flex;flex-direction:column;gap:12px;flex:1;justify-content:center}.rp-tool{display:flex;flex-direction:column;gap:4px}.rp-pct{font:700 20px Figtree,sans-serif}',
      '.rp-stack{display:flex;gap:2px;height:16px;border-radius:5px;background:var(--line);overflow:hidden}.rp-stack i{display:block;height:100%}',
      '.rp-two{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:12px;align-items:start}',
      '.rp-finds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:start}',
      'details.rp-find{padding:0;gap:0}details.rp-find>summary{list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:9px 12px;color:var(--ink);font-size:13.5px}details.rp-find>summary::-webkit-details-marker{display:none}details.rp-find>summary b{flex:1 1 60%;font-weight:600}details.rp-find>.dl,details.rp-find>.row{padding:0 12px 10px}',
      '.rp-ft{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--soft);flex-basis:100%}',
      '.rp-det>summary{font-weight:600}',
      '@media(max-width:1100px){.rp-top3{grid-template-columns:minmax(0,280px) minmax(0,1fr)}.rp-top3>section:last-child{grid-column:1/-1}.rp-tools{flex-direction:row}.rp-tool{flex:1}}',
      '@media(max-width:820px){.rp-top3,.rp-two,.rp-finds{grid-template-columns:minmax(0,1fr)}.rp-top3>section:last-child{grid-column:auto}.rp-tools{flex-direction:column}.rp-brow{grid-template-columns:minmax(0,1fr) 28px 84px;row-gap:3px}.rp-bl{grid-column:1/-1}}',
      '.rp-tiles{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}','@media(max-width:820px){.rp-tiles{grid-template-columns:repeat(3,1fr)}}',
      '.rp-tile{border:1px solid var(--line);border-radius:12px;padding:9px 12px;background:var(--surface);display:flex;flex-direction:column;gap:4px}',
      '.rp-tile .k{font-size:12.5px;color:var(--soft);font-weight:600}.rp-tile .v{font:700 20px/1.1 Figtree,Inter,sans-serif}.rp-tile .n{font-size:12.5px;color:var(--soft);line-height:1.4}',
      '.rp-sw{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}',
      '.rp-hero{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}',
      '@media(max-width:700px){.rp-desk{display:none}.rp-mob{display:block}.rp-form{grid-template-columns:minmax(0,1fr)}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ---------- yardımcılar ---------- */
  const esc = s => SN.esc(s);
  const D = SN.D;
  const DOGRULUK = { dogru: 'Doğru', eksik: 'Eksik', hatali: 'Hatalı', yok: 'Anılmadı' };
  const DOGRULUK_CHIP = { dogru: 'ok', eksik: 'warn', hatali: 'bad', yok: '' };
  const IZ = { var: { ad: 'Var', cls: 'ok' }, yok: { ad: 'Bulunamadı', cls: '' }, hatali: { ad: 'Hatalı', cls: 'bad' }, eski: { ad: 'Eski', cls: 'warn' } };
  const ETKI = { yuksek: { ad: 'Etki yüksek', cls: 'warn' }, orta: { ad: 'Etki orta', cls: 'info' }, dusuk: { ad: 'Etki düşük', cls: '' } };
  const TIPLER = [
    { id: 'hatali', ad: 'Hatalı bilgiler', alt: 'Yapay zekâ araçlarının ya da kaynakların sizin hakkınızda yanlış söylediği şeyler. Önce bunlara bakın.' },
    { id: 'eksik', ad: 'Eksikler', alt: 'Bulunamayan ya da eksik kalan kayıtlar.' },
    { id: 'firsat', ad: 'Fırsatlar', alt: 'Az emekle görünürlüğü artırabilecek alanlar.' },
    { id: 'guclu', ad: 'Güçlü yanlar', alt: 'Zaten iyi çalışan, korunacak noktalar.' }
  ];
  const STATUS = [{ id: 'devlet', ad: 'Kamu' }, { id: 'universite', ad: 'Üniversite' }, { id: 'ozel', ad: 'Özel' }];

  function fx() { const s = SN.state; s.x_baslangic = s.x_baslangic || { orcid: '', linkedin: '', instagram: '', tarih: '' }; return s.x_baslangic; }
  function kunye() { return D.skor.olcumKunyesi || {}; }
  function qs0() { return D.skor.soruSeti || []; }
  function tekrar() { return kunye().tekrar || 3; }
  function araclar() { const a = kunye().araclar; return a && a.length ? a : ['ChatGPT', 'Gemini', 'Perplexity']; }
  function olcumTarih() { const m = /Ölçüm\s+(.+?)\s+arasında/.exec(kunye().not || ''); return m ? m[1] : SN.today(); }
  function dec(n) { return Number(n || 0).toLocaleString('tr-TR', { maximumFractionDigits: 1 }); }
  function kaynakChips(arr) { return (arr || []).length ? (arr || []).map(k => '<span class="chip">' + esc(k) + '</span>').join(' ') : '<span class="muted">Kaynak gösterilmedi</span>'; }
  function olcumBul(h, qid, arac) { return (h.olcumler || []).find(o => o.soruId === qid && o.arac === arac); }
  function emptyBlock(msg, btnId, btnLabel) {
    return '<div class="empty"><p>' + esc(msg) + '</p><p style="margin-top:12px"><button class="btn primary" id="' + btnId + '">' + esc(btnLabel) + '</button></p></div>';
  }
  function steps(a, now) {
    const names = ['Profil', 'Tarama', 'Rapor'];
    return '<div class="steps" aria-label="Adımlar">' + names.map((n, i) => {
      const done = i < now, cur = i === now;
      return '<span class="' + (done ? 'done' : cur ? 'now' : '') + '"' + (cur ? ' aria-current="step"' : '') + '>' + (i + 1) + '. ' + n + (done ? ' · tamam' : '') + '</span>';
    }).join('') + '</div>';
  }

  /* ---------- geri bildirim ("Bu bilgi yanlış") ---------- */
  function fbVar(key) { return (SN.state.geriBildirim || []).some(g => g.hedef === key); }
  function fbMarks(root) {
    root.querySelectorAll('[data-fb-slot]').forEach(s => {
      s.innerHTML = fbVar(s.getAttribute('data-fb-slot')) ? '<span class="chip info">İtirazınız alındı</span>' : '';
    });
  }
  function fbModal(root, key, baslik) {
    const box = SN.modal(
      '<div class="mhead"><div><h2 class="h2">Bu bilgi yanlış</h2><p class="muted small" style="margin-top:4px">' + esc(baslik) + '</p></div>' +
      '<button class="btn ghost" data-close aria-label="Kapat">Kapat</button></div>' +
      '<div class="field"><label for="rp-fb-t">Ne yanlış?</label><select class="in" id="rp-fb-t">' +
      '<option value="Bu kayıt bana ait değil">Bu kayıt ya da yayın bana ait değil</option>' +
      '<option value="Kurumum veya unvanım değişti">Kurumum veya unvanım değişti</option>' +
      '<option value="Bilgi güncel değil">Bilgi güncel değil</option>' +
      '<option value="Diğer">Başka bir sorun</option></select></div>' +
      '<div class="field"><label for="rp-fb-n">Kısa not</label><textarea id="rp-fb-n" rows="3" placeholder="Doğrusu nedir? Bir cümle yeterli."></textarea></div>' +
      '<p class="rp-err" id="rp-fb-e" role="alert" hidden></p>' +
      '<p class="note">Notunuz ekibe iletilir. Doğrulanırsa ilgili puan yeniden hesaplanır ve raporda güncellenir.</p>' +
      '<div class="row"><button class="btn primary" id="rp-fb-g">Gönder</button><button class="btn ghost" data-close>Vazgeç</button></div>');
    box.querySelector('#rp-fb-g').addEventListener('click', () => {
      const tur = box.querySelector('#rp-fb-t').value;
      const not = box.querySelector('#rp-fb-n').value.trim();
      const err = box.querySelector('#rp-fb-e');
      if (tur === 'Diğer' && !not) { err.textContent = 'Lütfen kısa bir not yazın.'; err.hidden = false; return; }
      const s = SN.state, h = SN.hekim();
      s.geriBildirim = s.geriBildirim || [];
      s.geriBildirim.push({ id: 'GB' + (s.geriBildirim.length + 1), t: SN.now(), kim: h.ad, hedef: key, hedefAd: baslik, tur: tur, not: not, durum: 'inceleniyor' });
      SN.log(h.ad, 'Rapor bilgisine itiraz', baslik + ' · ' + tur + (not ? ' · ' + not : ''));
      SN.save();
      SN.closeModal();
      fbMarks(root);
      SN.toast('Bildiriminiz alındı. Ekip inceleyecek.');
    });
  }

  /* ---------- rota: baslangic ---------- */
  let tok = 0;

  function baslangic(el) {
    tok++;
    const s = SN.state, a = s.akis;
    if (a.profil && a.tarama) return baslangicOzet(el);
    return baslangicForm(el);
  }

  function baslangicOzet(el) {
    const h = SN.hekim(), sn = SN.sinif(h.skor);
    el.innerHTML =
      '<div class="vhead"><div><h1 class="h1">Başlangıç</h1><p class="sub">Profiliniz tamamlandı ve ilk ölçümünüz hazır.</p></div></div>' +
      steps(SN.state.akis, 3) +
      '<div class="panel blue"><div class="row between"><div><p class="h3">Başlangıç ölçümü tamamlandı</p>' +
      '<p class="muted small" style="margin-top:4px">Ölçüm dönemi: ' + esc(olcumTarih()) + (fx().tarih ? ' · Rapor tarihi: ' + esc(fx().tarih) : '') + '</p></div>' +
      '<span class="chip info">' + esc(sn.ad || h.sinif) + '</span></div>' +
      '<div class="row" style="gap:18px;align-items:flex-end"><div><div class="kpi">' + h.skor + '</div><div class="muted small">AI Score · ± ' + h.aralik + ' · 1000 üzerinden</div></div></div>' +
      '<p class="small">' + esc(h.ozet) + '</p>' +
      '<p class="note">Skor tıbbi yetkinliği ölçmez; yalnız dijital ve yapay zekâ görünürlüğünü gösterir.</p>' +
      '<div class="row"><button class="btn primary" id="rp-rapor">Raporu aç</button></div></div>' +
      '<div class="panel"><p class="h3">Sıradaki adım: Tanıma</p>' +
      '<p class="muted">Kendi yapay zekâ aracınızdan hazır yönergeyle bir tanıtım dosyası üretirsiniz, ardından kısa bir sohbetle üslubunuzu ve hedef alanlarınızı netleştiririz. Toplam yaklaşık 15 dakika; yarıda bırakıp kaldığınız yerden devam edebilirsiniz.</p>' +
      '<div class="row"><button class="btn primary" id="rp-tanima">Tanımaya geç</button></div></div>';
    el.querySelector('#rp-rapor').addEventListener('click', () => SN.go('rapor'));
    el.querySelector('#rp-tanima').addEventListener('click', () => SN.go('tanima'));
  }

  function baslangicForm(el) {
    const h = SN.hekim(), f = fx(), om = (D.hukuk && D.hukuk.onayMetinleri) || {};
    const fld = (id, label, val, extra) =>
      '<div class="field' + ((extra && extra.full) ? ' rp-full' : '') + '"><label for="rp-' + id + '">' + esc(label) + '</label>' +
      '<input type="text" id="rp-' + id + '" value="' + esc(val) + '"' + ((extra && extra.ph) ? ' placeholder="' + esc(extra.ph) + '"' : '') +
      ((extra && extra.ac) ? ' autocomplete="' + extra.ac + '"' : ' autocomplete="off"') + ((extra && extra.opt) ? '' : ' required') + '></div>';
    const statuOpts = '<option value="">Seçiniz</option>' + STATUS.map(x => '<option value="' + x.id + '"' + (h.kurumTuru === x.id ? ' selected' : '') + '>' + x.ad + '</option>').join('');
    el.innerHTML =
      '<div class="vhead"><div><h1 class="h1">Başlangıç</h1><p class="sub">Üç kısa adımda dijital izinizi ölçüp raporunuzu hazırlıyoruz.</p></div></div>' +
      steps(SN.state.akis, 0) +
      '<div class="panel"><h2 class="h2">Profiliniz</h2><p class="muted small">Bilgileriniz önceden dolduruldu; yanlış ya da eski olanı düzeltebilirsiniz. Ölçüm bu bilgilere göre yapılır.</p>' +
      '<div class="rp-form">' +
      fld('ad', 'Ad soyad', h.ad, { ac: 'name' }) + fld('unvan', 'Unvan', h.unvan) +
      fld('uzmanlik', 'Uzmanlık', h.uzmanlik) + fld('sehir', 'Şehir', h.sehir) +
      fld('kurum', 'Kurum', h.kurum) +
      '<div class="field"><label for="rp-statu">Çalışma statüsü</label><select class="in" id="rp-statu" required>' + statuOpts + '</select></div>' +
      fld('orcid', 'ORCID (isteğe bağlı)', f.orcid || '', { opt: true, ph: '0000-0000-0000-0000' }) +
      fld('linkedin', 'LinkedIn adresi (isteğe bağlı)', f.linkedin || '', { opt: true, ph: 'linkedin.com/in/...' }) +
      fld('instagram', 'Instagram adresi (isteğe bağlı)', f.instagram || '', { opt: true, ph: 'instagram.com/...' }) +
      '</div></div>' +
      '<div class="panel"><h2 class="h2">Kişisel verileriniz</h2>' +
      '<div class="rp-kvkk">' + esc(om.kvkkAydinlatmaOzeti || '') + '</div>' +
      '<label class="check"><input type="checkbox" id="rp-riza"><span>' + esc(om.acikRiza || 'Kişisel verilerimin işlenmesine açık rıza veriyorum.') + '</span></label>' +
      '<p class="note">Yalnız herkese açık kaynaklar taranır; hasta verisi işlenmez.</p>' +
      '<p class="rp-err" id="rp-err" role="alert" hidden></p>' +
      '<div class="row"><button class="btn primary" id="rp-start" disabled>Taramayı başlat</button><span class="muted small">Yaklaşık 15 saniye sürer.</span></div></div>';

    const riza = el.querySelector('#rp-riza'), btn = el.querySelector('#rp-start'), err = el.querySelector('#rp-err');
    const val = id => el.querySelector('#rp-' + id).value.trim();
    const kaydet = () => { f.orcid = val('orcid'); f.linkedin = val('linkedin'); f.instagram = val('instagram'); SN.save(); };
    ['orcid', 'linkedin', 'instagram'].forEach(id => el.querySelector('#rp-' + id).addEventListener('change', kaydet));
    riza.addEventListener('change', () => { btn.disabled = !riza.checked; });
    btn.addEventListener('click', () => {
      if (!riza.checked) return;
      const eksik = [['ad', 'Ad soyad'], ['unvan', 'Unvan'], ['uzmanlik', 'Uzmanlık'], ['sehir', 'Şehir'], ['kurum', 'Kurum']].filter(x => !val(x[0])).map(x => x[1]);
      if (!el.querySelector('#rp-statu').value) eksik.push('Çalışma statüsü');
      if (eksik.length) { err.textContent = 'Lütfen doldurun: ' + eksik.join(', ') + '.'; err.hidden = false; return; }
      err.hidden = true;
      h.ad = val('ad'); h.unvan = val('unvan'); h.uzmanlik = val('uzmanlik'); h.sehir = val('sehir'); h.kurum = val('kurum');
      h.kurumTuru = el.querySelector('#rp-statu').value;
      kaydet();
      SN.log(h.ad, 'Profil bilgileri ve açık rıza onaylandı', h.uzmanlik + ' · ' + h.sehir + ' · ' + h.kurum);
      taramaCalistir(el, h);
    });
  }

  function taramaCalistir(el, h) {
    const myTok = ++tok;
    const srcs = h.izHaritasi || [], qs = D.skor.soruSeti || [], tools = araclar();
    const P1 = srcs.length ? 7000 : 0, P2 = 7000, SPEED = [0.86, 0.94, 1];
    el.innerHTML =
      '<div class="vhead"><div><h1 class="h1">Başlangıç</h1><p class="sub">Dijital iziniz taranıyor. Bu ekrandan ayrılırsanız tarama baştan başlar.</p></div></div>' +
      steps(SN.state.akis, 1) +
      '<p class="small muted" id="rp-live" role="status" aria-live="polite">Tarama başladı.</p>' +
      '<div class="panel"><h2 class="h2">Kaynaklar</h2><div id="rp-srcs">' + srcs.map((x, i) =>
        '<div class="rp-src" id="rp-s' + i + '"><span class="rp-ic"><span class="dot"></span></span><div class="grow" style="flex:1"><div class="row between"><b class="rp-n rp-w">' + esc(x.kaynak) + '</b><span class="rp-st muted small">Sırada</span></div><div class="rp-nt muted small"></div></div></div>').join('') + '</div></div>' +
      '<div class="panel"><h2 class="h2">Yapay zekâ araçlarına ' + qs.length + ' soru soruluyor</h2><p class="muted small">Her soru her araçta ' + tekrar() + ' kez, yeni bir sohbette sorulur.</p>' +
      tools.map((t, i) => '<div class="rp-tool" id="rp-t' + i + '"><div class="row between"><b>' + esc(t) + '</b><span class="muted small rp-c">Sırada</span></div>' + SN.bar(0) + '<div class="rp-q"></div></div>').join('') + '</div>' +
      '<div class="row"><button class="btn ghost" id="rp-iptal">Vazgeç</button></div>';
    el.querySelector('#rp-iptal').addEventListener('click', () => { tok++; baslangicForm(el); });

    const live = el.querySelector('#rp-live');
    const t0 = Date.now();
    const lastS = srcs.map(() => -1), lastT = tools.map(() => -1);
    let bitti = false;

    function tick() {
      if (tok !== myTok || !el.isConnected) return;
      const t = Date.now() - t0;
      const per = srcs.length ? P1 / srcs.length : 1;
      let doneN = 0;
      srcs.forEach((x, i) => {
        const st = t >= (i + 1) * per ? 2 : t >= i * per ? 1 : 0;
        if (st === 2) doneN++;
        if (st === lastS[i]) return;
        lastS[i] = st;
        const row = el.querySelector('#rp-s' + i); if (!row) return;
        const info = IZ[x.durum] || { ad: x.durum || '', cls: '' };
        const nameEl = row.querySelector('.rp-n');
        if (st === 0) { row.querySelector('.rp-ic').innerHTML = '<span class="dot"></span>'; }
        else if (st === 1) { row.querySelector('.rp-ic').innerHTML = '<span class="spin" aria-hidden="true"></span>'; row.querySelector('.rp-st').textContent = 'Taranıyor'; nameEl.classList.remove('rp-w'); }
        else {
          row.querySelector('.rp-ic').innerHTML = '<span class="dot ' + (x.durum === 'var' ? 'ok' : x.durum === 'hatali' ? 'bad' : x.durum === 'eski' ? 'warn' : '') + '" style="margin-top:0"></span>';
          row.querySelector('.rp-st').innerHTML = '<span class="chip ' + info.cls + '">' + esc(info.ad) + '</span>';
          row.querySelector('.rp-nt').textContent = x.not || '';
          nameEl.classList.remove('rp-w');
        }
      });
      const t2 = Math.max(0, t - P1);
      tools.forEach((tn, i) => {
        const dur = P2 * (SPEED[i] || 1);
        const p = Math.min(1, t2 / dur);
        const qi = Math.min(qs.length, Math.floor(p * qs.length));
        const key = t2 <= 0 ? 0 : Math.round(p * 100) + 1;
        if (key === lastT[i]) return;
        lastT[i] = key;
        const box = el.querySelector('#rp-t' + i); if (!box) return;
        box.querySelector('.bar>i').style.width = Math.round(p * 100) + '%';
        if (t2 <= 0) return;
        if (p >= 1) { box.querySelector('.rp-c').textContent = 'Tamamlandı'; box.querySelector('.rp-q').textContent = qs.length + ' soru yanıtlandı.'; }
        else {
          box.querySelector('.rp-c').textContent = 'Soru ' + (qi + 1) + ' / ' + qs.length;
          box.querySelector('.rp-q').textContent = qs[qi] ? '“' + SN.soruMetni(qs[qi], h) + '”' : '';
        }
      });
      const msg = t < P1 ? 'Kaynak taranıyor: ' + doneN + ' / ' + srcs.length : t < P1 + P2 ? 'Yapay zekâ araçları soruluyor' : 'Rapor hazırlanıyor';
      if (live.textContent !== msg) live.textContent = msg;
      if (t >= P1 + P2) {
        if (!bitti) { bitti = true; setTimeout(bitir, 700); }
        return;
      }
      setTimeout(tick, 120);
    }
    function bitir() {
      if (tok !== myTok || !el.isConnected) return;
      const s = SN.state, hh = SN.hekim();
      s.akis.profil = true; s.akis.tarama = true;
      fx().tarih = SN.today();
      SN.log(hh.ad, 'Başlangıç ölçümü tamamlandı', 'AI Score ' + hh.skor + ' ± ' + hh.aralik + ' · ' + hh.sinif + ' · ' + srcs.length + ' kaynak, ' + qs.length + ' soru × ' + tools.length + ' araç');
      SN.save();
      SN.toast('Başlangıç ölçümünüz tamamlandı.');
      SN.go('rapor');
    }
    tick();
  }

  /* ---------- rota: rapor ---------- */
  function dots(o) {
    const n = Math.min(tekrar(), Math.max(0, o.gecti || 0)), tk = tekrar();
    let s = '';
    for (let i = 0; i < tk; i++) s += '<i class="' + (i < n ? 'f' : '') + '"></i>';
    return '<span class="rp-dots ' + esc(o.dogruluk || '') + '" aria-hidden="true">' + s + '</span>';
  }
  function cellLabel(q, arac, o, h) {
    if (!o) return SN.soruMetni(q, h) + ' · ' + arac + ': kayıt yok';
    return SN.soruMetni(q, h) + ' · ' + arac + ': ' + tekrar() + ' tekrarın ' + (o.gecti || 0) + ' tanesinde adı geçti, yanıt ' + (DOGRULUK[o.dogruluk] || '').toLowerCase();
  }
  function cellBtn(q, arac, o, h, wide) {
    if (!o) return '<span class="rp-cell rp-none" aria-label="' + esc(cellLabel(q, arac, o, h)) + '">' + (wide ? '<span>' + esc(arac) + '</span>' : '') + '<span>Kayıt yok</span></span>';
    return '<button type="button" class="rp-cell" data-q="' + esc(q.id) + '" data-a="' + esc(arac) + '" aria-label="' + esc(cellLabel(q, arac, o, h)) + '" title="' + esc((DOGRULUK[o.dogruluk] || '')) + '">' +
      (wide ? '<span>' + esc(arac) + '</span>' : '') + dots(o) + '<span>' + (o.gecti || 0) + '/' + tekrar() + '</span></button>';
  }

  function kanitModal(root, h, qid, arac) {
    const q = SN.soru(qid), o = olcumBul(h, qid, arac);
    if (!q || !o) return;
    const sira = o.sira ? o.sira + '. sıra' : (q.tur === 'oneri' ? (o.gecti ? 'Sıra belirtilmedi' : 'Listede yer almadı') : 'Bu soru türünde sıra aranmaz');
    const key = 'olcum:' + qid + ':' + arac;
    const box = SN.modal(
      '<div class="mhead"><div><p class="muted small">' + esc(qid) + ' · ' + esc(arac) + '</p><h2 class="h2" style="margin-top:2px">' + esc(SN.soruMetni(q, h)) + '</h2></div>' +
      '<button class="btn ghost" data-close aria-label="Kapat">Kapat</button></div>' +
      '<dl class="dl">' +
      '<dt>Tekrar</dt><dd>' + tekrar() + ' tekrarın ' + (o.gecti || 0) + ' tanesinde adınız geçti ' + dots(o) + '</dd>' +
      '<dt>Sıra</dt><dd>' + esc(sira) + '</dd>' +
      '<dt>Doğruluk</dt><dd><span class="chip ' + (DOGRULUK_CHIP[o.dogruluk] || '') + '">' + esc(DOGRULUK[o.dogruluk] || '—') + '</span></dd>' +
      '<dt>Tarih</dt><dd>' + esc(olcumTarih()) + '</dd>' +
      '<dt>Koşul</dt><dd>Yeni sohbet, oturum kapalı, geçmiş ve kişiselleştirme kapalı, web erişimi açık</dd>' +
      '<dt>Soru amacı</dt><dd>' + esc(q.niyet || '') + '</dd></dl>' +
      '<div><p class="h3">Yanıt özeti</p><p style="margin-top:4px">' + esc(o.yanitOzeti || '') + '</p></div>' +
      '<div><p class="h3">Gösterilen kaynaklar</p><div class="row" style="margin-top:6px">' + kaynakChips(o.kaynaklar) + '</div></div>' +
      '<p class="note">Yanıtın tam metni ve ekran görüntüsü kanıt kaydında saklanır.</p>' +
      '<div class="row between"><span data-fb-slot="' + esc(key) + '"></span><div class="row"><button class="btn" id="rp-yanlis">Bu bilgi yanlış</button><button class="btn ghost" data-close>Kapat</button></div></div>');
    fbMarks(box);
    box.querySelector('#rp-yanlis').addEventListener('click', () => fbModal(root, key, qid + ' · ' + arac + ': ' + SN.soruMetni(q, h)));
  }

  /* Boyut penceresi için kanıt satırları */
  function izSatir(x) {
    const i = IZ[x.durum] || { ad: x.durum || '', cls: '' };
    return '<div class="it"><span class="dot ' + (x.durum === 'var' ? 'ok' : x.durum === 'hatali' ? 'bad' : x.durum === 'eski' ? 'warn' : '') + '"></span><div class="grow"><div class="row between"><b>' + esc(x.kaynak) + '</b><span class="chip ' + i.cls + '">' + esc(i.ad) + '</span></div><div class="muted small">' + esc(x.not || '') + '</div></div></div>';
  }
  function izFiltre(h, re) { return (h.izHaritasi || []).filter(x => re.test(x.kaynak || '')); }
  function boyutKanit(h, id) {
    const os = h.olcumler || [], tk = tekrar();
    const oneriIds = (D.skor.soruSeti || []).filter(q => q.tur === 'oneri').map(q => q.id);
    const kimlikIds = (D.skor.soruSeti || []).filter(q => q.tur === 'kimlik').map(q => q.id);
    let html = '';
    if (id === 'yz') {
      const on = os.filter(o => oneriIds.indexOf(o.soruId) >= 0);
      html += '<p class="muted small">Öneri sorularında (hasta bir hekim ararken) adınızın geçtiği tekrarlar:</p><div class="list">' +
        araclar().map(a => {
          const r = on.filter(o => o.arac === a), top = r.length * tk, g = r.reduce((x, o) => x + (o.gecti || 0), 0);
          return '<div class="it"><div class="grow"><div class="row between"><b>' + esc(a) + '</b><span>' + g + ' / ' + top + ' tekrar</span></div>' + SN.bar(top ? g / top * 100 : 0) + '</div></div>';
        }).join('') + '</div><p class="note">Tek tek soru ve yanıtlar için raporda “Yapay zekâ araçlarında görünürlük” ızgarasındaki hücrelere dokunun.</p>';
    } else if (id === 'dogruluk') {
      const kl = os.filter(o => kimlikIds.indexOf(o.soruId) >= 0 && o.gecti > 0);
      const say = d => kl.filter(o => o.dogruluk === d).length;
      html += '<p class="muted small">Kimlik sorularındaki yanıtlar, onayladığınız künyeyle karşılaştırılır.</p>' +
        '<div class="row"><span class="chip ok">Doğru ' + say('dogru') + '</span><span class="chip warn">Eksik ' + say('eksik') + '</span><span class="chip bad">Hatalı ' + say('hatali') + '</span></div>' +
        '<div class="list">' + kl.filter(o => o.dogruluk !== 'dogru').map(o => {
          const q = SN.soru(o.soruId);
          return '<div class="it"><span class="dot ' + (o.dogruluk === 'hatali' ? 'bad' : 'warn') + '"></span><div class="grow"><b>' + esc(o.arac) + ' · ' + esc(o.soruId) + '</b> <span class="chip ' + (DOGRULUK_CHIP[o.dogruluk] || '') + '">' + esc(DOGRULUK[o.dogruluk] || '') + '</span><div class="muted small">' + esc(q ? SN.soruMetni(q, h) : '') + '</div><div class="small">' + esc(o.yanitOzeti) + '</div></div></div>';
        }).join('') + '</div>';
      if (!kl.some(o => o.dogruluk !== 'dogru')) html += '<p class="small">Kayıtlı kimlik yanıtlarında yanlış ya da eksik bilgi saptanmadı.</p>';
    } else if (id === 'akademik') {
      const ak = h.akademik || {};
      html += '<dl class="dl"><dt>Yayın</dt><dd>' + SN.num(ak.yayinSayisi) + '</dd><dt>Atıf</dt><dd>' + SN.num(ak.atif) + '</dd><dt>h-indeks</dt><dd>' + SN.num(ak.hIndex) + '</dd><dt>ORCID</dt><dd>' + (ak.orcid ? 'Var' : 'Kayıt yok') + '</dd><dt>Google Scholar</dt><dd>' + (ak.scholarProfili ? 'Profil var' : 'Profil yok') + '</dd></dl>' +
        '<div class="list">' + izFiltre(h, /orcid|scholar|pubmed|yök|yok akademik|dergipark/i).map(izSatir).join('') + '</div>';
    } else if (id === 'profil') {
      const f = (h.izHaritasi || []).filter(x => x.durum !== 'var');
      html += '<p class="muted small">Kaynaklar arasında çelişen ya da güncel olmayan kayıtlar:</p><div class="list">' + (f.length ? f.map(izSatir).join('') : '<p class="small">Çelişen kayıt saptanmadı.</p>') + '</div>';
    } else if (id === 'web') {
      html += '<div class="list">' + izFiltre(h, /hastane|kurum|randevu|harita|işletme|web|site/i).map(izSatir).join('') + '</div>';
    } else if (id === 'sosyal') {
      const so = h.sosyal || {};
      html += '<div class="list">' + ['linkedin', 'instagram'].map(k => {
        const x = so[k] || {}, i = IZ[x.durum] || { ad: x.durum || '—', cls: '' };
        return '<div class="it"><div class="grow"><div class="row between"><b>' + (k === 'linkedin' ? 'LinkedIn' : 'Instagram') + '</b><span class="chip ' + i.cls + '">' + esc(i.ad) + '</span></div><div class="muted small">' + (x.var ? 'Hesap var · son paylaşım: ' + esc(x.sonPaylasim || 'yok') : 'Hesap bulunamadı') + '</div></div></div>';
      }).join('') + '</div><p class="note">Takipçi sayısı puanı belirlemez; varlık, süreklilik ve bilgilendirici nitelik değerlendirilir.</p>';
    }
    return html;
  }
  function boyutModal(h, b) {
    const v = (h.boyutSkorlari || {})[b.id], v0 = v == null ? 0 : v;
    SN.modal(
      '<div class="mhead"><div><h2 class="h2">' + esc(b.ad) + '</h2><p class="muted small" style="margin-top:4px">Ağırlık %' + b.agirlik + ' · Puan ' + v0 + ' / 100 · Skora katkı ' + dec(v0 * b.agirlik / 10) + ' / ' + b.agirlik * 10 + '</p></div>' +
      '<button class="btn ghost" data-close aria-label="Kapat">Kapat</button></div>' +
      SN.bar(v0) +
      '<p>' + esc(b.aciklama) + '</p>' +
      '<div><p class="h3">Nasıl ölçülür</p><p class="muted" style="margin-top:4px">' + esc(b.nasilOlculur) + '</p></div>' +
      '<div><p class="h3">Alt ölçütler</p><ul style="margin:6px 0 0;padding-left:20px">' + (b.altOlcutler || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
      '<div><p class="h3">Sizin kanıtlarınız</p><div style="margin-top:6px">' + boyutKanit(h, b.id) + '</div></div>' +
      '<div class="row"><button class="btn ghost" data-close>Kapat</button></div>', { wide: true });
  }

  function rapor(el) {
    const s = SN.state;
    if (!(s.akis.profil && s.akis.tarama)) {
      el.innerHTML = '<div class="vhead"><div><h1 class="h1">AI Score raporu</h1><p class="sub">Raporunuz, başlangıç ölçümü bittikten sonra burada görünür.</p></div></div>' +
        emptyBlock('Henüz ölçüm yapılmadı. Profilinizi onaylayıp taramayı başlattığınızda rapor hazırlanır.', 'rp-git', 'Başlangıca git');
      el.querySelector('#rp-git').addEventListener('click', () => SN.go('baslangic'));
      return;
    }
    const h = SN.hekim(), sn = SN.sinif(h.skor), tk = tekrar(), kn = kunye();
    const uyarilar = (D.hukuk && D.hukuk.raporUyarilari) || [];
    const bolumler = [['rp-b-boy', 'Boyutlar'], ['rp-b-bul', 'Bulgular'], ['rp-b-yz', 'YZ görünürlüğü'], ['rp-b-iz', 'Dijital iz'], ['rp-b-formul', 'Formül'], ['rp-b-kunye', 'Künye']];

    /* üst: skor + boyut grafiği + araç grafiği */
    const boy = D.skor.boyutlar || [];
    const ak0 = h.akademik || {}, so0 = h.sosyal || {}, li = so0.linkedin || {}, ig = so0.instagram || {};
    const ay = t => { const m = /^(\d{4})-(\d{2})/.exec(t || ''); return m ? ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'][+m[2] - 1] + ' ' + m[1] : ''; };
    const DG = [['dogru', 'Doğru anıldı', 'var(--green)'], ['eksik', 'Eksik bilgiyle', '#D9A53A'], ['hatali', 'Hatalı bilgiyle', 'var(--red)']];
    const aracOz = a => {
      const o = (h.olcumler || []).filter(x => x.arac === a), n = o.length * tk, c = { dogru: 0, eksik: 0, hatali: 0 };
      o.forEach(x => { const g = x.gecti || 0; if (c[x.dogruluk] != null) c[x.dogruluk] += g; else c.eksik += g; });
      const g = c.dogru + c.eksik + c.hatali;
      return { n: n, g: g, c: c, y: n ? Math.round(100 * g / n) : 0 };
    };
    let toplam = 0;
    const brow = boy.map(b => {
      const v = (h.boyutSkorlari || {})[b.id] || 0, k = v * b.agirlik / 10, mx = b.agirlik * 10; toplam += k;
      const renk = v >= 70 ? 'var(--green)' : v < 40 ? 'var(--red)' : '#D9A53A';
      return '<button type="button" class="rp-brow" data-boyut="' + esc(b.id) + '" title="' + esc(b.aciklama) + '">' +
        '<span class="rp-bl">' + esc(b.ad) + '</span>' +
        '<span class="rp-bt"><i style="width:' + v + '%;background:' + renk + '"></i></span>' +
        '<span class="rp-bv">' + v + '</span>' +
        '<span class="rp-bp">' + dec(k) + ' / ' + mx + ' puan</span></button>';
    }).join('');
    const hes = SN.hesapla(h);

    let html = '<div class="vhead"><div><h1 class="h1">AI Score raporu</h1><p class="sub">' + esc(h.ad) + ' · ' + esc(h.uzmanlik) + ' · ' + esc(h.kurum) + ' · Başlangıç ölçümü ' + esc(olcumTarih()) + '</p></div>' +
      '<button class="btn" id="rp-pdf">PDF al</button></div>';

    html += '<div class="rp-top3">' +
      '<section class="panel rp-hero">' + SN.gauge(h.skor, h.aralik) +
        '<div class="rp-band">' + (D.skor.siniflar || []).map(c => { const on = h.skor >= c.alt && h.skor <= c.ust; return '<span class="' + (on ? 'on' : '') + '" title="' + esc(c.aciklama) + '"><i style="background:' + SN.BANT[SN.bantNo(c.alt)] + '"></i>' + esc(c.ad) + '<small>' + c.alt + '–' + c.ust + '</small></span>'; }).join('') + '</div>' +
        '<p class="small"><b>' + esc(sn.ad || h.sinif) + '.</b> ' + esc(sn.aciklama) + '</p>' +
        '<p class="note">Skor tıbbi yetkinliği ölçmez; yalnız dijital ve yapay zekâ görünürlüğünü gösterir.</p></section>' +

      '<section class="panel" id="rp-b-boy"><div class="row between"><h2 class="h3">Skoru oluşturan 6 boyut</h2><span class="note">100 üzerinden · ayrıntı için dokunun</span></div>' +
        '<div class="rp-bars">' + brow + '</div>' +
        '<div class="rp-sum"><span>Toplam</span><b>' + hes + ' / 1000 puan</b></div>' +
        '<div class="rp-leg"><span><i class="rp-sw" style="background:var(--green)"></i>Güçlü (70+)</span><span><i class="rp-sw" style="background:#D9A53A"></i>Orta</span><span><i class="rp-sw" style="background:var(--red)"></i>Zayıf (40 altı)</span></div></section>' +

      '<section class="panel"><div class="row between"><h2 class="h3">Yapay zekâ sizi anıyor mu?</h2><span class="note">' + (qs0().length * tk) + ' yanıt / araç</span></div>' +
        '<div class="rp-tools">' + araclar().map(a => { const r = aracOz(a);
          return '<div class="rp-tool"><div class="row between"><b>' + esc(a) + '</b><span class="rp-pct">%' + r.y + '</span></div>' +
            '<div class="rp-stack" role="img" aria-label="' + esc(a) + ': ' + r.n + ' yanıtın ' + r.g + ' tanesinde adınız geçti">' +
            DG.map(d => r.c[d[0]] ? '<i style="width:' + (100 * r.c[d[0]] / r.n) + '%;background:' + d[2] + '" title="' + d[1] + ': ' + r.c[d[0]] + '"></i>' : '').join('') + '</div>' +
            '<span class="note">' + r.n + ' yanıtın ' + r.g + '’inde adınız geçti' + (r.c.hatali ? ' · ' + r.c.hatali + ' hatalı' : '') + '</span></div>'; }).join('') + '</div>' +
        '<div class="rp-leg">' + DG.map(d => '<span><i class="rp-sw" style="background:' + d[2] + '"></i>' + d[1] + '</span>').join('') + '<span><i class="rp-sw" style="background:var(--line)"></i>Anılmadı</span></div></section>' +
      '</div>';

    /* sayılar şeridi */
    const tile = (k, v, n, renk) => '<div class="rp-tile"><span class="k">' + esc(k) + '</span><span class="v"' + (renk ? ' style="color:var(--' + renk + ')"' : '') + '>' + esc(v) + '</span><span class="n">' + esc(n) + '</span></div>';
    html += '<div class="rp-tiles">' +
      tile('Yayın', SN.num(ak0.yayinSayisi || 0), 'son yayın ' + (ak0.sonYayinYili || '—')) +
      tile('Atıf', SN.num(ak0.atif || 0), 'h-indeks ' + (ak0.hIndex || 0)) +
      tile('ORCID', ak0.orcid ? 'Var' : 'Yok', ak0.orcid ? 'tek kimlikte' : 'yayınlar dağınık', ak0.orcid ? 'green' : 'red') +
      tile('Scholar', ak0.scholarProfili ? 'Var' : 'Yok', ak0.scholarProfili ? 'profil açık' : 'profil yok', ak0.scholarProfili ? 'green' : 'red') +
      tile('LinkedIn', li.var ? SN.num(li.takipci || 0) : 'Yok', li.var ? 'son paylaşım ' + (ay(li.sonPaylasim) || '—') : 'hesap bulunamadı', li.var ? (li.durum === 'eski' ? 'orange' : '') : 'red') +
      tile('Instagram', ig.var ? SN.num(ig.takipci || 0) : 'Yok', ig.var ? 'son paylaşım ' + (ay(ig.sonPaylasim) || '—') : 'hesap bulunamadı', ig.var ? (ig.durum === 'eski' ? 'orange' : '') : 'red') +
      '</div>';

    /* bulgular: sıkı kartlar */
    const bl = h.bulgular || [];
    html += '<section class="panel" id="rp-b-bul"><div class="row between"><h2 class="h3">Ne yapmalı? ' + bl.length + ' bulgu</h2><span class="note">Kanıt ve öneri için bulguya dokunun</span></div>';
    if (!bl.length) html += '<div class="empty">Bu ölçümde bulgu yok.</div>';
    html += '<div class="rp-finds">';
    TIPLER.forEach(g => {
      bl.map((b, i) => ({ b: b, i: i })).filter(x => x.b.tip === g.id).forEach(x => {
        const e = ETKI[x.b.etki] || { ad: x.b.etki || '', cls: '' };
        html += '<details class="rp-find ' + g.id + '"><summary><span class="rp-ft">' + esc(g.ad) + '</span><b>' + esc(x.b.baslik) + '</b><span class="chip ' + e.cls + '">' + esc(e.ad) + '</span><span data-fb-slot="bulgu:' + x.i + '"></span></summary>' +
          '<dl class="dl"><dt>Kanıt</dt><dd>' + esc(x.b.kanit) + '</dd><dt>Öneri</dt><dd>' + esc(x.b.oneri) + '</dd></dl>' +
          '<div class="row"><button class="btn ghost" data-yanlis="' + x.i + '">Bu bilgi yanlış</button></div></details>';
      });
    });
    html += '</div></section>';

    /* YZ görünürlük ızgarası */
    const qs = D.skor.soruSeti || [], ar = araclar();
    html += '<div class="rp-two"><section class="panel" id="rp-b-yz"><div class="row between"><h2 class="h3">Soru soru: hangi araç ne dedi?</h2><span class="note">Nokta = adınızın geçtiği tekrar · kanıt için dokunun</span></div>' +
      '<div class="rp-leg"><span><span class="rp-dots dogru" aria-hidden="true"><i class="f"></i></span>Doğru</span><span><span class="rp-dots eksik" aria-hidden="true"><i class="f"></i></span>Eksik</span><span><span class="rp-dots hatali" aria-hidden="true"><i class="f"></i></span>Hatalı</span><span><span class="rp-dots" aria-hidden="true"><i></i></span>Anılmadı</span></div>' +
      '<div class="rp-desk tablewrap"><table class="rp-grid"><thead><tr><th>Soru</th>' + ar.map(a => '<th class="c">' + esc(a) + '</th>').join('') + '</tr></thead><tbody>' +
      qs.map(q => '<tr><td><span class="muted small">' + esc(q.id) + '</span> ' + esc(SN.soruMetni(q, h)) + '</td>' + ar.map(a => '<td class="c">' + cellBtn(q, a, olcumBul(h, q.id, a), h, false) + '</td>').join('') + '</tr>').join('') +
      '</tbody></table></div>' +
      '<div class="rp-mob">' + qs.map(q => '<div class="rp-mq"><div><span class="muted small">' + esc(q.id) + '</span> ' + esc(SN.soruMetni(q, h)) + '</div><div class="row">' + ar.map(a => cellBtn(q, a, olcumBul(h, q.id, a), h, true)).join('') + '</div></div>').join('') + '</div></section>';

    /* iz haritası */
    html += '<section class="panel" id="rp-b-iz"><h2 class="h3">Dijital iz haritası</h2><div class="list">' + ((h.izHaritasi || []).length ? h.izHaritasi.map(izSatir).join('') : '<div class="empty">Kaynak kaydı yok.</div>') + '</div></section></div>';

    /* örnek yayınlar */
    const ak = h.akademik || {};
    if ((ak.ornekYayinlar || []).length) html += '<details class="panel rp-det"><summary>Örnek yayınlar (' + ak.ornekYayinlar.length + ')</summary><div class="list">' + ak.ornekYayinlar.map(p => '<div class="it"><div class="grow"><b>' + esc(p.baslik) + '</b><div class="muted small">' + esc(p.dergi) + ' · ' + esc(p.yil) + ' · ' + SN.num(p.atif) + ' atıf</div></div></div>').join('') + '</div></details>';

    /* yöntem: kapalı */
    html += '<details class="panel rp-det" id="rp-b-kunye"><summary>Ölçüm nasıl yapıldı, skor nasıl hesaplandı?</summary>' +
      '<p class="muted small">' + esc(D.skor.formulAciklamasi || '') + '</p>' +
      '<dl class="dl"><dt>Sorgu</dt><dd>' + qs.length + ' soru × ' + ar.length + ' araç × ' + tk + ' tekrar = ' + qs.length * ar.length * tk + ' sorgu</dd>' +
      '<dt>Araçlar</dt><dd>' + esc(ar.join(', ')) + '</dd><dt>Tarih</dt><dd>' + esc(olcumTarih()) + '</dd><dt>Doğruluk referansı</dt><dd>Hekimin onayladığı künye</dd>' +
      '<dt>Sonraki ölçüm</dt><dd>4-6 hafta sonra, aynı soru seti ve araçlarla. Fark iki aralığın toplamından küçükse “anlamlı değişim yok” yazılır.</dd></dl>' +
      '<p class="muted small">' + esc(kn.not || '') + '</p>' +
      '<ul class="small muted" style="margin:0;padding-left:18px">' + uyarilar.map(u => '<li>' + esc(u) + '</li>').join('') + '</ul></details>';

    html += '<div class="panel blue"><div class="row between"><div><p class="h3">Sıradaki adım: Tanıma</p><p class="muted small">Üslubunuzu ve hedef alanlarınızı birlikte netleştiriyoruz.</p></div><button class="btn primary" id="rp-tanima">Tanımaya geç</button></div></div>' +
      '<p class="note">Bu rapor tanıtım amacıyla kullanılamaz; PDF çıktısında “tanıtım amaçlı kullanılamaz” filigranı bulunur.</p>';

    el.innerHTML = html;
    fbMarks(el);

    el.querySelector('#rp-pdf').addEventListener('click', () => {
      SN.log(h.ad, 'Rapor PDF olarak istendi', 'E-posta ile gönderildi');
      SN.toast('Rapor e-posta adresinize gönderildi.');
    });
    el.querySelector('#rp-tanima').addEventListener('click', () => SN.go('tanima'));
    el.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => {
      const t = el.querySelector('#' + b.getAttribute('data-jump'));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    el.querySelectorAll('[data-boyut]').forEach(b => b.addEventListener('click', () => {
      const bo = SN.boyut(b.getAttribute('data-boyut'));
      if (bo) boyutModal(h, bo);
    }));
    el.querySelectorAll('[data-yanlis]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.getAttribute('data-yanlis')), x = (h.bulgular || [])[i];
      if (x) fbModal(el, 'bulgu:' + i, x.baslik);
    }));
    el.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => kanitModal(el, h, b.getAttribute('data-q'), b.getAttribute('data-a'))));
  }

  SN.register('baslangic', { title: 'Profil ve tarama', short: 'Tarama', roles: ['hekim'], order: 12, icon: 'baslangic', render: baslangic });
  SN.register('rapor', { title: 'AI Score raporu', short: 'Rapor', roles: ['hekim'], order: 5, icon: 'rapor', render: rapor });
})();
