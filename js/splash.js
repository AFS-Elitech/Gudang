/* splash.js: layar pembuka, PIN, dan kubus AFS */
(function () {
  try { localStorage.removeItem('gudang_pin'); } catch (e) {} // bersihkan PIN versi lama
  const MASA = 4 * 60 * 60 * 1000; // PIN berlaku 4 jam
  let sampai = 0;
  const sesi = () => { try { const s = JSON.parse(localStorage.getItem('gudang_sesi')); return s && s.sampai > Date.now() ? s : null; } catch (e) { return null; } };
  const hapusSesi = () => localStorage.removeItem('gudang_sesi');
  const simpanSesi = pin => { const s = sesi(); sampai = s && s.pin === pin ? s.sampai : Date.now() + MASA; localStorage.setItem('gudang_sesi', JSON.stringify({ pin, sampai })); };
  let tema = ''; try { tema = localStorage.getItem('tema') || ''; } catch (e) {}
  document.documentElement.dataset.theme = tema || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const css = document.createElement('style');
  css.textContent = `
  .afs{--s:84px;width:var(--s);height:var(--s);position:relative;transform-style:preserve-3d;transform:rotateX(-26deg) rotateY(-38deg);transition:transform .9s}
  .afs:not(.tutup){transform:translate(18px,-16px) scale(.82) rotateX(-26deg) rotateY(-38deg)}
  .afs div{position:absolute;width:var(--s);height:var(--s);left:0;top:0;transform-style:preserve-3d;transform-origin:50% 100%;transition:transform .9s cubic-bezier(.6,0,.2,1)}
  .afs i{position:absolute;inset:-.3px;background:var(--primary,#4483ea);-webkit-mask:var(--m) center/100% 100% no-repeat;mask:var(--m) center/100% 100% no-repeat}
  .afs .f{transform:translateZ(calc(var(--s)/2)) rotateX(-90deg)}
  .afs .a{top:-100%;transform:rotateX(0deg)}
  .afs .s{transform:rotateY(90deg) translateZ(calc(var(--s)/2)) rotateX(-90deg)}
  .afs.tutup .f{transform:translateZ(calc(var(--s)/2)) rotateX(0deg)}
  .afs.tutup .a{transform:rotateX(90deg);transition-delay:.25s}
  .afs.tutup .s{transform:rotateY(90deg) translateZ(calc(var(--s)/2)) rotateX(0deg);transition-delay:.15s}
  .afs .f i{filter:brightness(.82)}.afs .s i{filter:brightness(.65)}
  #splash{position:fixed;inset:0;z-index:10000;background:var(--bg,#e8e8e8);color:var(--text,#474747);overflow:hidden;transition:opacity .5s}
  #splash .kotak,#splash .nama,#splash form{position:absolute;left:50%;top:38%}
  #splash .kotak{margin:-42px 0 0 -42px;perspective:900px;transition:transform .7s ease}
  #splash .nama{margin:-30px 0 0 -22px;font:800 22px/1.25 system-ui;letter-spacing:.06em;opacity:0;transform:translateX(24px);transition:.6s}
  #splash .nama small{display:block;font-weight:500;letter-spacing:.3em;font-size:15px}
  #splash.geser .kotak{transform:translateX(-86px)}
  #splash.geser .nama{opacity:1;transform:none;transition-delay:.45s}
  #splash form{top:calc(38% + 100px);width:240px;margin-left:-120px;text-align:center;opacity:0;visibility:hidden;transition:.4s}
  #splash.minta form{opacity:1;visibility:visible}
  #splash input,#splash button{width:100%;padding:13px;border-radius:14px;font:inherit;text-align:center;margin-top:8px}
  #splash input{border:1px solid var(--border,#ccc);background:var(--surface,#fff);color:inherit;letter-spacing:.3em}
  #splash button{border:0;background:var(--primary,#4483ea);color:#fff;font-weight:700}
  #splash .lingkar{position:absolute;left:50%;top:38%;width:40px;height:40px;margin:-20px;border-radius:50%;background:var(--primary,#4483ea);transform:scale(0);transition:transform .8s cubic-bezier(.6,0,.4,1);z-index:2}
  #splash.meluas .lingkar{transform:scale(70)}
  #loadingOverlay .spinner{display:none}
  #loadingOverlay .afs{--s:64px;margin:40px auto 56px}`;
  document.head.append(css);

  const kubus = () => {
    const k = document.createElement('div');
    k.className = 'afs';
    k.innerHTML = '<div class="f"><i style="--m:url(assets/f.svg)"></i><div class="a"><i style="--m:url(assets/a.svg)"></i></div></div><div class="s"><i style="--m:url(assets/s.svg)"></i></div>';
    return k;
  };
  const tunggu = ms => new Promise(r => setTimeout(r, ms));

  const layar = document.createElement('div');
  layar.id = 'splash';
  layar.innerHTML = `<div class="kotak"></div><div class="nama">AFTERSALES<small>WAREHOUSE</small></div>
    <form><label for="pin">PIN pengaman</label><input id="pin" type="password" inputmode="numeric" autocomplete="off">
    <button>Masuk</button><p role="alert"></p></form><div class="lingkar"></div>`;
  const k = kubus();
  layar.querySelector('.kotak').append(k);
  document.body.append(layar);

  const form = layar.querySelector('form'), input = form.querySelector('input'),
    tombol = form.querySelector('button'), pesan = form.querySelector('p');
  let selesai;
  window.pinSiap = new Promise(r => selesai = r);

  async function cek(pin) {
    const res = await fetch(API_URL, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn: 'getStockDataForUI', args: [], pin })
    });
    return res.json();
  }
  async function buka(pin) {
    layar.classList.remove('geser', 'minta');
    await tunggu(800);
    k.classList.remove('tutup');
    await tunggu(900);
    layar.classList.add('meluas');
    await tunggu(800);
    selesai(pin);
    layar.style.opacity = 0;
    await tunggu(500);
    layar.remove();
  }
  async function coba(pin) {
    tombol.disabled = true; pesan.textContent = 'Memeriksa…';
    try {
      const out = await cek(pin);
      if (out.ok) { simpanSesi(pin); return buka(pin); }
      if (out.auth) hapusSesi();
      pesan.textContent = out.auth ? 'PIN salah.' : 'Server bermasalah: ' + out.error;
    } catch (e) { pesan.textContent = 'Tidak bisa terhubung. Coba lagi.'; }
    tombol.disabled = false;
    layar.classList.add('minta');
    if (pesan.textContent.startsWith('PIN')) input.value = '';
  }
  /* Kunci setelah 4 jam tanpa memuat ulang, supaya isian form tidak hilang */
  let terkunci = false;
  function cekMasa() {
    if (terkunci || !sampai || Date.now() < sampai) return;
    terkunci = true; hapusSesi();
    if (window.closeScanner) closeScanner();
    const d = document.createElement('dialog');
    d.style.cssText = 'margin:auto;border:0;border-radius:18px;padding:22px;width:280px;text-align:center;background:var(--surface);color:var(--text)';
    d.innerHTML = `<form><p>Sesi 4 jam habis. Masukkan PIN.</p><input type="password" inputmode="numeric" autocomplete="off" aria-label="PIN" style="width:100%;padding:12px;margin:12px 0;text-align:center"><button class="submit-btn" style="width:100%;color:#fff">Buka</button><p role="alert"></p></form>`;
    d.oncancel = e => e.preventDefault();
    d.querySelector('form').onsubmit = async e => {
      e.preventDefault();
      const pin = d.querySelector('input').value.trim(), info = d.querySelector('[role=alert]');
      if (!pin) return;
      info.textContent = 'Memeriksa…';
      try {
        const out = await cek(pin);
        if (!out.ok) { info.textContent = out.auth ? 'PIN salah.' : 'Server bermasalah.'; return; }
        simpanSesi(pin); terkunci = false; d.close(); d.remove();
      } catch (x) { info.textContent = 'Tidak bisa terhubung.'; }
    };
    document.body.append(d); d.showModal();
  }
  setInterval(cekMasa, 30000);
  document.addEventListener('visibilitychange', cekMasa);
  form.onsubmit = e => { e.preventDefault(); if (input.value.trim()) coba(input.value.trim()); };

  addEventListener('DOMContentLoaded', async () => {
    const muat = document.getElementById('loadingOverlay');
    if (muat) {
      const kl = kubus();
      muat.prepend(kl);
      setInterval(() => { if (muat.classList.contains('active')) kl.classList.toggle('tutup'); }, 1500);
    }
    await tunggu(200);
    k.classList.add('tutup');
    await tunggu(1300);
    layar.classList.add('geser');
    await tunggu(800);
    const s = sesi();
    if (s) return coba(s.pin); // masih dalam 4 jam
    hapusSesi();
    layar.classList.add('minta');
    input.focus();
  });
})();
