// Gian hàng: lọc nhóm, tìm kiếm, chọn loại và thêm vào đơn ngay tại trang.
addEventListener('DOMContentLoaded', () => {
  const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
  const hop = $('#hop-mua'), bao = $('#bao-them');
  const them = (ma, n, ten) => {
    const don = kho.doc('don', {}); don[ma] = Math.min((don[ma] || 0) + n, 99); kho.ghi('don', don); capNhatSoMon();
    $('#bao-ten').textContent = `Đã thêm ${ten} vào đơn.`; bao.hidden = false;
    clearTimeout(them.h); them.h = setTimeout(() => { bao.hidden = true; }, 6000);
  };
  let mon;
  $$('[data-mua]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || !hop.showModal) return;
    e.preventDefault(); mon = JSON.parse(a.dataset.mua);
    if (mon.loai.length === 1 && !('moHop' in a.dataset)) return them(mon.loai[0][0], 1, mon.ten);
    $('#hop-ten').textContent = mon.ten; $('#hop-anh').src = `/anh/the/${mon.id}.webp`; $('#hop-sl').value = 1;
    $('#hop-loai').replaceChildren(...mon.loai.map(([ma, ten, gia], i) => {
      const l = document.createElement('label'), r = document.createElement('input'), t = document.createElement('span'), b = document.createElement('b');
      r.type = 'radio'; r.name = 'loai'; r.value = ma; r.checked = i === 0; t.textContent = ten; b.textContent = gia; l.append(r, t, b); return l;
    }));
    hop.showModal();
  }));
  $('#hop-dong').addEventListener('click', () => hop.close());
  hop.addEventListener('click', e => { if (e.target === hop) hop.close(); });
  $('#hop-form').addEventListener('submit', e => {
    e.preventDefault();
    const ma = $('input[name=loai]:checked', hop).value, n = Math.min(Math.max(parseInt($('#hop-sl').value, 10) || 1, 1), 99);
    hop.close(); them(ma, n, `${mon.ten}, ${mon.loai.find(l => l[0] === ma)[1]}`);
  });

  // Trang sản phẩm: ?loai=... mở sẵn đúng loại; bấm đặt thì thêm vào đơn, không rời trang.
  const chon = $('#chon-loai');
  if (chon) {
    const ma = new URLSearchParams(location.search).get('loai');
    $$('input', chon).forEach(i => { if (i.value === ma) i.checked = true; });
    chon.addEventListener('submit', e => {
      e.preventDefault();
      const i = $('input:checked', chon);
      them(i.value, 1, `${$('h1').textContent}, ${i.nextElementSibling.textContent}`);
    });
  }

  const luoi = $('#luoi'); if (!luoi) return;
  const bo = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const the = $$('.mon', luoi), o = $('#tim'), tuDau = $('#tieu-de-luoi').textContent;
  function tim(tu) {
    const chu = bo(tu).split(/\s+/).filter(Boolean); let n = 0;
    // Ưu tiên khớp trọn từ ("trà" không ra "tràm"); không có thì mới khớp một phần.
    const tron = t => chu.every(c => bo(t.dataset.tim).split(' ').includes(c));
    const khop = the.some(tron) ? tron : t => chu.every(c => bo(t.dataset.tim).includes(c));
    the.forEach(t => { const co = khop(t); t.hidden = !co; n += co; });
    $('#tieu-de-luoi').textContent = tu ? `${n} sản phẩm cho "${tu}"` : tuDau;
    $('#tieu-de-luoi').classList.toggle('an-chu', !tu); // chỉ hiện khi đang tìm
    $('#khong-thay').hidden = n > 0; $('#hoi-shop').hidden = Boolean(tu);
  }
  $('#form-tim').addEventListener('submit', e => { e.preventDefault(); tim(o.value.trim()); });
  o.addEventListener('input', () => tim(o.value.trim()));
  $('#xep').addEventListener('change', e => {
    const so = { ban: (a, b) => b.dataset.ban - a.dataset.ban, re: (a, b) => a.dataset.gia - b.dataset.gia, dat: (a, b) => b.dataset.gia - a.dataset.gia }[e.target.value];
    (so ? [...the].sort(so) : the).forEach(t => luoi.insertBefore(t, $('#hoi-shop')));
  });
  const q = new URLSearchParams(location.search).get('tim');
  if (q) { o.value = q; tim(q.trim()); }
});
