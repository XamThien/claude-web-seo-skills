// Dùng ở mọi trang: nhớ khách đến từ đâu và số món trong đơn.
window.kho = {
  doc(k, md) { try { return JSON.parse(localStorage.getItem(k)) ?? md; } catch { return md; } },
  ghi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
(() => {
  const q = new URLSearchParams(location.search);
  let nguon = [q.get('utm_source'), q.get('utm_campaign')].filter(Boolean).join(' / ');
  if (!nguon && document.referrer) {
    try { const h = new URL(document.referrer).host; if (h !== location.host) nguon = h; } catch {}
  }
  if (nguon) kho.ghi('nguon', nguon.slice(0, 200));
  window.capNhatSoMon = () => {
    const n = Object.values(kho.doc('don', {})).reduce((a, b) => a + b, 0);
    document.querySelectorAll('[data-so-mon]').forEach(e => { e.textContent = n || ''; });
  };
  capNhatSoMon();
})();
