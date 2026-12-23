/* bridge.js : meniru google.script.run memakai fetch, khusus di GitHub Pages */
const API_URL = 'https://script.google.com/macros/s/AKfycbwTRs-aMCYEl2UKcWAYyqcoXNQQVQpJqOhu43eTCli0UZvre84ymiyyxRDx5rE-UNp8/exec';

(function () {
  async function panggil(fn, args) {
    const pin = await window.pinSiap; // diisi oleh splash.js
    if (!pin) throw new Error('PIN belum diisi');
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn, args, pin })
    });
    const out = await res.json();
    if (!out.ok) {
      if (out.auth && localStorage.getItem('gudang_pin')) {
        localStorage.removeItem('gudang_pin');
        location.reload();
      }
      throw new Error(out.error);
    }
    return out.data;
  }

  const runner = h => new Proxy({}, {
    get(_, nama) {
      if (nama === 'withSuccessHandler') return ok => runner({ ...h, ok });
      if (nama === 'withFailureHandler') return gagal => runner({ ...h, gagal });
      return (...args) => {
        panggil(nama, args).then(
          data => h.ok && h.ok(data),
          err => h.gagal ? h.gagal(err) : console.error(err));
      };
    }
  });

  window.google = { script: { get run() { return runner({}); }, host: { close() {} } } };
})();
