/* menu.js: menu dropdown, daftar melayang, ikon seragam, scanner dengan konfirmasi */
(function () {
  const css = document.createElement('style');
  css.textContent = `
  body{padding:0 0 24px!important}
  body.ada-fab{padding-bottom:calc(96px + env(safe-area-inset-bottom))!important}
  .app-bar{position:relative}
  #menuBtn{width:44px;height:44px;flex:none;border-radius:14px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:22px;cursor:pointer}
  .segctl-wrap{display:contents!important}
  .segctl{position:absolute!important;right:0;top:100%;margin-top:8px;z-index:70;width:220px!important;height:auto!important;flex-direction:column!important;justify-content:flex-start!important;border:1px solid var(--border)!important;border-radius:16px!important;padding:6px!important;box-shadow:0 12px 32px #0004}
  .segctl:not(.buka){display:none!important}
  .segctl .seg-btn{flex:none!important;flex-direction:row!important;justify-content:flex-start;gap:12px;width:100%;padding:12px!important;border-radius:10px}
  .segctl .seg-btn .seg-label{font-size:14px}
  .segctl .seg-btn.active{background:var(--primary-bg)!important}
  #fab{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(18px + env(safe-area-inset-bottom));z-index:55;display:none;align-items:center;gap:10px;padding:14px 22px;border:0;border-radius:99px;background:var(--primary);color:#fff;font:700 15px system-ui;box-shadow:0 8px 24px #0004;white-space:nowrap;cursor:pointer}
  body.ada-fab #fab{display:flex}
  body.ada-fab::after{content:'';position:fixed;left:0;right:0;bottom:0;height:calc(82px + env(safe-area-inset-bottom));background:var(--bg);border-top:1px solid var(--border);z-index:54}
  #fab b{background:#fff;color:var(--primary);border-radius:99px;min-width:26px;padding:2px 8px}
  .sheet{position:fixed;inset:0;z-index:60;background:#0007;display:flex;align-items:flex-end;justify-content:center}
  .sheet[hidden]{display:none}
  .sheet>div{width:100%;max-width:620px;max-height:85vh;overflow:auto;background:var(--bg);border-radius:22px 22px 0 0;padding:12px 14px 24px;animation:naik .25s}
  .tutupSheet{display:block;margin:0 0 8px auto;background:none;border:0;color:var(--primary);font:700 14px system-ui;cursor:pointer}
  img.ic-s{width:1.15em;height:1.15em;min-width:16px;min-height:16px;vertical-align:middle;flex:none}
  :root[data-theme=dark] img.ic-s{filter:brightness(0) invert(1)}
  .scan-btn,.submit-btn,.submit-btn.outbound,.submit-btn.inbound{background:var(--primary)!important;border-radius:14px!important}
  .scan-btn img,.submit-btn img{filter:brightness(0) invert(1)!important}
  .scan-btn img{width:22px;height:22px}
  .pasang-scan{position:relative}.pasang-scan input{padding-right:54px!important}
  #hasilScan{width:min(320px,90vw);margin-top:14px;text-align:center;color:#fff}
  #hasilScan b{display:block;font-size:24px;word-break:break-all;margin:6px 0 12px}
  #hasilScan button{padding:13px 24px;margin:4px;border-radius:14px;border:1px solid #fff6;background:transparent;color:#fff;font:700 15px system-ui}
  #hasilScan button.ya{background:var(--primary);border-color:var(--primary)}`;
  css.textContent += `
  body{padding-top:calc(68px + env(safe-area-inset-top))!important}
  .app-bar{position:fixed!important;top:0;left:0;right:0;z-index:50;margin:0!important;box-sizing:border-box;padding:calc(10px + env(safe-area-inset-top)) max(14px,calc(50% - 310px)) 10px!important;background:var(--bg);border-bottom:1px solid var(--border)}
  .app-bar>img{width:44px!important;height:44px!important}.merek{font-size:15px}
  #tirai{position:fixed;inset:0;z-index:70;background:#0006;display:none}#tirai:has(+.buka){display:block}
  .segctl{position:fixed!important;top:calc(66px + env(safe-area-inset-top))!important;right:max(12px,calc(50% - 310px))!important;left:auto!important;bottom:auto!important;margin:0!important;z-index:71!important;max-height:calc(100dvh - 90px);overflow:auto!important;background:var(--surface)!important}
  .segctl .seg-btn{padding:11px 12px!important}.segctl .seg-btn img{width:22px;height:22px;opacity:1!important;filter:none}
  :root[data-theme=dark] .segctl .seg-btn img{filter:none}
  .notif-panel{z-index:72!important}
  .masthead{text-align:left!important;margin:0 0 14px!important;padding:4px 2px 0!important}
  #pageH1{font-size:22px!important;margin:8px 0 2px!important}#pageSub{font-size:13px!important;margin:0!important}
  #page{padding-top:4px!important;padding-left:12px!important;padding-right:12px!important}
  .view .card{padding:16px!important;border-radius:18px!important}
  .radio-group input[type=radio]:checked+label{background:var(--primary)!important;border-color:var(--primary)!important}
  body.ada-fab::after{height:calc(70px + env(safe-area-inset-bottom))}
  #fab{bottom:calc(11px + env(safe-area-inset-bottom));padding:12px 22px}`;
  document.head.append(css);
  const $ = i => document.getElementById(i);
  const buat = (tag, attr = {}) => Object.assign(document.createElement(tag), attr);

  css.textContent += `
  body{padding-top:calc(52px + env(safe-area-inset-top))!important}
  .app-bar{gap:8px!important;padding-top:calc(6px + env(safe-area-inset-top))!important;padding-bottom:6px!important}
  .app-bar>img{width:34px!important;height:34px!important}.merek{font-size:13px;line-height:1.15}
  .app-bar .notif-bell,#menuBtn{width:38px!important;height:38px!important;border-radius:11px!important;font-size:19px}
  .app-bar .notif-bell img{width:20px;height:20px}
  .segctl,.notif-panel{top:calc(56px + env(safe-area-inset-top))!important}
  body.ada-fab{padding-bottom:calc(66px + env(safe-area-inset-bottom))!important}
  body.ada-fab::after{height:calc(50px + env(safe-area-inset-bottom))}
  #fab{bottom:calc(8px + env(safe-area-inset-bottom));padding:7px 14px;font-size:13px;gap:8px}
  #fab b{min-width:20px;padding:0 6px}`;
  css.textContent += `
  /* kamera tampil biasa: satu layar penuh, tanpa bingkai dan area gelap */
  #scannerModal{background:#000!important;backdrop-filter:none!important;justify-content:flex-end!important;padding:0 0 calc(20px + env(safe-area-inset-bottom))!important}
  #qrReaderBox{position:absolute!important;inset:0;max-width:none!important;border:0!important;border-radius:0!important;display:flex;align-items:center;justify-content:center}
  #qrReaderBox video{width:100%!important;height:auto!important;max-height:100%}
  #scannerStatus,#hasilScan,#gantiKamera,.scanner-close{position:relative;z-index:1}
  #scannerStatus{margin:0 0 8px!important;padding:6px 14px;border-radius:99px;background:#000a}
  #hasilScan:not(:empty){margin:0 0 10px;padding:12px;border-radius:18px;background:#000c}
  #gantiKamera,.scanner-close{background:#000a!important}`;
  css.textContent += `
  #bingkai{position:fixed;z-index:1;pointer-events:none;--w:#fff;transition:all .1s linear;
    background:linear-gradient(var(--w),var(--w)) 0 0/28px 4px,linear-gradient(var(--w),var(--w)) 0 0/4px 28px,
      linear-gradient(var(--w),var(--w)) 100% 0/28px 4px,linear-gradient(var(--w),var(--w)) 100% 0/4px 28px,
      linear-gradient(var(--w),var(--w)) 0 100%/28px 4px,linear-gradient(var(--w),var(--w)) 0 100%/4px 28px,
      linear-gradient(var(--w),var(--w)) 100% 100%/28px 4px,linear-gradient(var(--w),var(--w)) 100% 100%/4px 28px;
    background-repeat:no-repeat}
  #bingkai[hidden]{display:none}#bingkai.jadi{--w:#35d07f}`;
  /* Menu dropdown */
  const bar = document.querySelector('.app-bar'), nav = $('segctl');
  $('setBtn').remove();
  const menu = buat('button', { id: 'menuBtn', textContent: '☰', ariaLabel: 'Menu' });
  const set = buat('button', { className: 'seg-btn' });
  set.dataset.view = 'setting';
  set.append(ikon('settings'), buat('span', { className: 'seg-label', textContent: 'Pengaturan' }));
  set.onclick = () => switchView('setting');
  nav.append(set); // menu baru (mis. Stok Opname) cukup ditambah di sini
  bar.append(menu);
  // header dan menu ditaruh langsung di body supaya tidak tertimpa isi halaman
  const tirai = buat('div', { id: 'tirai' });
  document.body.append(bar, tirai, nav);
  menu.onclick = e => { e.stopPropagation(); $('notifPanel').classList.remove('active', 'open', 'show'); nav.classList.toggle('buka'); };
  document.addEventListener('click', () => nav.classList.remove('buka'));

  /* Daftar melayang */
  const fab = buat('button', { id: 'fab' });
  document.body.append(fab);
  const panel = {};
  function lembar(view, judul, angka, isi) {
    const s = buat('div', { className: 'sheet', hidden: true }), kotak = buat('div');
    const x = buat('button', { className: 'tutupSheet', textContent: 'Tutup', onclick: () => s.hidden = true });
    kotak.append(x, ...isi); s.append(kotak); document.body.append(s);
    s.addEventListener('click', e => { if (e.target === s || e.target.closest('.li')) s.hidden = true; });
    panel[view] = { s, judul, angka };
    new MutationObserver(tampilFab).observe(angka, { childList: true, characterData: true, subtree: true });
  }
  function tampilFab() {
    const p = panel[currentMode];
    document.body.classList.toggle('ada-fab', !!p);
    if (p) fab.replaceChildren(p.judul, buat('b', { textContent: p.angka.textContent }));
  }
  [['inbound', 'Daftar barang', 'listMasuk'], ['outbound', 'Daftar barang', 'listKeluar'], ['servis', 'Service aktif']].forEach(([v, judul, riwayat]) => {
    const view = $('view-' + v);
    const kartu = v === 'servis' ? $('servisAktifList').closest('.card') : view.querySelector('.workspace-side');
    const isi = [kartu];
    if (riwayat) isi.push($(riwayat).previousElementSibling, $(riwayat));
    lembar(v, judul, kartu.querySelector('.card-count'), isi);
  });
  fab.onclick = () => panel[currentMode].s.hidden = false;
  const tutupSemua = () => Object.values(panel).forEach(p => p.s.hidden = true);
  const pindah = switchView;
  switchView = function (...a) { tutupSemua(); nav.classList.remove('buka'); pindah(...a); tampilFab(); };
  const sukses = showSuccess;
  showSuccess = function (...a) { tutupSemua(); sukses(...a); };

  /* Ikon seragam dari assets/ */
  const PETA = { box: 'total-barang', flask: 'service', 'tray-in': 'masuk', 'tray-out': 'keluar', search: 'cari', trash: 'hapus', x: 'hapus', bell: 'notifikasi', check: 'berhasil', 'check-circle': 'berhasil', 'arrow-return': 'kembali' };
  function ganti(root) {
    root.querySelectorAll('svg use').forEach(u => {
      const id = (u.getAttribute('href') || '').slice(4);
      const n = id === 'camera' && u.closest('.scan-btn') ? 'scan' : PETA[id]; // kamera foto tetap ikon kamera
      if (!n) return;
      const img = buat('img', { src: `assets/${n}.svg`, alt: '', className: 'ic-s' });
      u.closest('svg').replaceWith(img);
    });
  }

  /* Tombol scan service sama dengan menu lain */
  document.querySelector('#view-servis [onclick="openScanner(\'servis\')"]').remove();
  const sn = $('svs_noseri'), bungkus = buat('div', { className: 'pasang-scan' });
  sn.before(bungkus); bungkus.append(sn);
  const tombolScan = buat('button', { type: 'button', className: 'scan-btn', ariaLabel: 'Scan', onclick: () => openScanner('servis') });
  tombolScan.innerHTML = '<svg class="icon"><use href="#ic-camera"/></svg>';
  bungkus.append(tombolScan);
  ganti(document.body);
  new MutationObserver(() => ganti(document.body)).observe(document.body, { childList: true, subtree: true });

  /* Scanner: satu scan, tampil nomor, Confirm, lanjut. Nomor sama ditolak. */
  let kamera, tahan = false, abaikan = '', sampai = 0, servis = [];
  const render = renderServisAktif;
  renderServisAktif = list => { servis = list || []; render(list); };
  const hasil = buat('div', { id: 'hasilScan' });
  $('scannerStatus').after(hasil);
  const kecil = t => String(t || '').trim().toLowerCase();

  function sudahAda(kode) {
    const k = kecil(kode);
    if (scanMode === 'inbound') {
      const produk = kecil($('ib_produk').value);
      return inboundBatchCart.some(i => kecil(i.noSeri) === k) ||
        allStockData.some(d => kecil(d.seri) === k && kecil(d.nama) === produk && d.status === 'Ready');
    }
    if (scanMode === 'outbound') return outboundBatchCart.some(i => kecil(i.noSeri) === k);
    return servis.some(i => kecil(i.noSeri || i.seri) === k);
  }
  function lanjut(kode) {
    abaikan = kode; sampai = Date.now() + 2500; tahan = false; hasil.replaceChildren();
    $('bingkai').hidden = true; $('bingkai').classList.remove('jadi');
    $('scannerStatus').textContent = 'Arahkan kamera ke barcode berikutnya';
  }
  function terbaca(kode) {
    kode = kode.trim();
    if (tahan || (kode === abaikan && Date.now() < sampai)) return;
    tahan = true; navigator.vibrate?.(80);
    $('bingkai').classList.add('jadi');
    const ganda = sudahAda(kode);
    $('scannerStatus').textContent = ganda ? 'Nomor sama, ditolak' : 'Periksa nomor seri';
    const tombol = (teks, cls, aksi) => buat('button', { textContent: teks, className: cls, onclick: aksi });
    hasil.replaceChildren(buat('b', { textContent: kode }), ...(ganda
      ? [tombol('Lanjut scan', 'ya', () => lanjut(kode))]
      : [tombol('Ulang', '', () => lanjut(kode)), tombol('Confirm', 'ya', () => {
          if (scanMode === 'servis') {
            sn.value = kode; ['input', 'change', 'blur'].forEach(n => sn.dispatchEvent(new Event(n)));
            return closeScanner();
          }
          (scanMode === 'inbound' ? addSerialToInboundBatch : addSerialToOutboundBatch)(kode);
          lanjut(kode);
        })]));
  }
  /* Pilih kamera utama, bukan ultrawide. Pilihan "Ganti kamera" diingat. */
  let daftarKamera = [], idKamera = '';
  const nomor = c => Number((c.label.match(/camera2? (\d+)/i) || [])[1] ?? 99);
  async function cariKamera() {
    const semua = await Html5Qrcode.getCameras();
    const belakang = semua.filter(c => /back|rear|belakang|environment/i.test(c.label));
    daftarKamera = (belakang.length ? belakang : semua)
      .sort((a, b) => /wide|tele|macro/i.test(a.label) - /wide|tele|macro/i.test(b.label) || nomor(a) - nomor(b));
    let simpan = ''; try { simpan = localStorage.getItem('kamera') || ''; } catch (e) {}
    idKamera = daftarKamera.some(c => c.id === simpan) ? simpan : daftarKamera[0]?.id || '';
  }
  const ganti_ = buat('button', { id: 'gantiKamera', type: 'button', textContent: 'Ganti kamera' });
  ganti_.style.cssText = 'margin-bottom:8px;padding:10px 20px;border-radius:99px;border:1px solid #fff6;background:transparent;color:#fff;font:600 14px system-ui';
  hasil.after(ganti_);
  async function nyalakan() {
    const c = kamera = new Html5Qrcode('qrReaderBox');
    const video = { width: { ideal: 1920 }, height: { ideal: 1080 }, advanced: [{ focusMode: 'continuous' }] };
    if (idKamera) video.deviceId = { exact: idKamera }; else video.facingMode = 'environment';
    await c.start(idKamera || { facingMode: 'environment' }, { fps: 10, videoConstraints: video }, cadangan);
    cariBingkai(c);
    if (kamera !== c) return c.stop();
    const i = daftarKamera.findIndex(k => k.id === idKamera);
    ganti_.hidden = daftarKamera.length < 2;
    ganti_.textContent = `Ganti kamera (${i + 1}/${daftarKamera.length})`;
  }
  const gagal = () => { $('scannerStatus').textContent = 'Kamera tidak bisa dibuka. Periksa izin kamera.'; };
  ganti_.onclick = async () => {
    const c = kamera;
    if (!c || !c.isScanning) return;
    ganti_.disabled = true;
    const i = daftarKamera.findIndex(k => k.id === idKamera);
    idKamera = daftarKamera[(i + 1) % daftarKamera.length].id;
    try { localStorage.setItem('kamera', idKamera); } catch (e) {}
    try { await c.stop(); c.clear(); if (kamera === c) await nyalakan(); } catch (e) { gagal(); }
    ganti_.disabled = false;
  };
  /* Bingkai sudut mengikuti barcode yang ditemukan, lalu baru dianggap berhasil */
  const bingkai = buat('div', { id: 'bingkai', hidden: true });
  $('scannerModal').append(bingkai);
  function tampilBingkai(x, y, w, t) {
    Object.assign(bingkai.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: t + 'px' });
    bingkai.hidden = false;
    $('scannerStatus').textContent = 'Barcode ditemukan, tahan sebentar';
  }
  async function cariBingkai(c) {
    if (!window.BarcodeDetector) return;
    const detektor = new BarcodeDetector();
    let calon = '', mulai = 0, terlihat = 0;
    while (kamera === c) {
      await new Promise(r => setTimeout(r, 100));
      const v = document.querySelector('#qrReaderBox video');
      if (tahan || !v || !v.videoWidth) continue;
      const temu = (await detektor.detect(v).catch(() => []))[0];
      if (kamera !== c || tahan) continue;
      const kini = Date.now();
      if (!temu || (temu.rawValue === abaikan && kini < sampai)) {
        if (kini - terlihat > 400) { bingkai.hidden = true; calon = ''; }
        continue;
      }
      // ubah koordinat video menjadi koordinat layar
      const r = v.getBoundingClientRect(), s = Math.min(r.width / v.videoWidth, r.height / v.videoHeight), b = temu.boundingBox;
      const dx = r.left + (r.width - v.videoWidth * s) / 2, dy = r.top + (r.height - v.videoHeight * s) / 2;
      tampilBingkai(dx + b.x * s - 10, dy + b.y * s - 10, b.width * s + 20, b.height * s + 20);
      terlihat = kini;
      if (temu.rawValue !== calon) { calon = temu.rawValue; mulai = kini; }
      else if (kini - mulai >= 600) terbaca(calon);
    }
  }
  /* Pembaca bawaan pustaka: dipakai bila HP tidak bisa memberi posisi barcode */
  let menunggu = false;
  function cadangan(kode) {
    const c = kamera;
    if (menunggu || tahan || (kode === abaikan && Date.now() < sampai)) return;
    menunggu = true;
    setTimeout(() => {
      if (kamera === c && !tahan) {
        if (bingkai.hidden) {
          const w = Math.min(innerWidth * .7, 300);
          tampilBingkai((innerWidth - w) / 2, (innerHeight - w * .6) / 2, w, w * .6);
          setTimeout(() => { if (kamera === c) terbaca(kode); }, 500);
        } else terbaca(kode);
      }
      menunggu = false;
    }, window.BarcodeDetector ? 1200 : 0);
  }
  openScanner = async function (mode) {
    const produk = { inbound: 'ib_produk', outbound: 'ob_produk' }[mode];
    if (produk && !$(produk).value.trim()) return alert('Isi nama produk dulu');
    if ($('scannerModal').classList.contains('active')) return;
    scanMode = mode; tahan = false; abaikan = ''; hasil.replaceChildren(); ganti_.hidden = true;
    $('scannerModal').classList.add('active');
    $('scannerStatus').textContent = 'Arahkan kamera ke barcode / QR Code';
    try {
      await cariKamera().catch(() => {});
      if ($('scannerModal').classList.contains('active')) await nyalakan();
    } catch (e) { gagal(); }
  };
  closeScanner = function () {
    const c = kamera; kamera = null;
    $('scannerModal').classList.remove('active'); hasil.replaceChildren();
    $('bingkai').hidden = true; $('bingkai').classList.remove('jadi');
    if (c && c.isScanning) c.stop().then(() => c.clear()).catch(() => {});
  };
})();
