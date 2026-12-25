// Gian hàng: lọc nhóm, tìm kiếm, chọn loại và thêm vào đơn ngay tại trang.
addEventListener('DOMContentLoaded', () => {
  const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
  const hop = $('#hop-mua'), bao = $('#bao-them');
  const them = (ma, n, ten) => {
    const don = kho.doc('don', {}); don[ma] = Math.min((don[ma] || 0) + n, 99); kho.ghi('don', don); capNhatSoMon();
    $('#bao-ten').textContent = `Đã thêm ${ten} vào giỏ hàng.`; bao.hidden = false;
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
    const ma = $('input[name=loai]:checked', hop).value, n = soLuong($('#hop-sl'));
    hop.close(); them(ma, n, `${mon.ten}, ${mon.loai.find(l => l[0] === ma)[1]}`);
  });

  // Nút bớt, thêm số lượng: dùng chung cho hộp chọn loại và trang sản phẩm.
  const soLuong = o => Math.min(Math.max(parseInt(o.value, 10) || 1, 1), 99);
  $$('.chon-sl').forEach(k => k.addEventListener('click', e => {
    const b = e.target.closest('button'), o = $('input', k); if (!b) return;
    o.value = Math.min(Math.max(soLuong(o) + Number(b.dataset.buoc), 1), 99);
    o.dispatchEvent(new Event('change', { bubbles: true }));
  }));

  // Nhóm đang xem có thể nằm ngoài màn hình hẹp: kéo hàng nhóm tới đúng chỗ.
  const loc = $('.loc'), dang = loc && $('[aria-current]', loc);
  if (dang) loc.scrollLeft = dang.offsetLeft - loc.offsetLeft - 48;

  // Trang sản phẩm: ?loai=... mở sẵn đúng loại. "Thêm vào đơn" ở lại trang, bên dưới hiện số đang có trong đơn và link đặt hàng.
  const chon = $('#chon-loai');
  if (chon) {
    const ma = new URLSearchParams(location.search).get('loai'), thanh = $('#thanh-mua'), sl = $('#sp-sl');
    $$('input[type=radio]', chon).forEach(i => { if (i.value === ma) i.checked = true; });
    const dangChon = () => $('input[type=radio]:checked', chon);
    const maDang = () => { const i = dangChon(); return i ? i.value : chon.elements.them.value; };
    const ve = () => {
      const i = dangChon(), n = soLuong(sl), gia = Number($$('.khoi-gia').find(k => k.dataset.loai === maDang()).dataset.gia);
      const co = kho.doc('don', {})[maDang()] || 0, daCo = $('#da-co');
      $('#tam-tinh').textContent = gia ? (gia * n).toLocaleString('de-DE') + 'đ' : '';
      daCo.hidden = !co; $('span', daCo).textContent = `Trong giỏ đang có ${co}.`;
      if (i) $$('.khoi-gia').forEach(k => { k.hidden = k.dataset.loai !== i.value; });
      if (i) { const g = i.parentElement.querySelector('b').textContent; $('b', thanh).textContent = /\d/.test(g) ? g : 'Shop báo giá'; }
      ve.ten ??= $('span', thanh).textContent;
      $('span', thanh).textContent = (i ? i.nextElementSibling.textContent : ve.ten) + (n > 1 ? ` × ${n}` : '');
    };
    chon.addEventListener('change', ve); ve();
    chon.addEventListener('submit', e => {
      sl.value = soLuong(sl);
      e.preventDefault();
      const i = dangChon(), n = soLuong(sl);
      them(maDang(), n, `${n} × ${i ? `${chon.dataset.ten}, ${i.nextElementSibling.textContent}` : chon.dataset.ten}`);
      sl.value = 1; ve();
    });
    // Vùng xét kéo dài xuống dưới: chỉ khi nút mua nằm phía trên màn hình mới hiện thanh, kể cả lúc trang nhảy thẳng xuống.
    new IntersectionObserver(([m]) => { thanh.hidden = m.isIntersecting; }, { rootMargin: '0px 0px 100000px 0px' }).observe($('#nut-mua'));
  }

  const luoi = $('#luoi'); if (!luoi) return;
  const bo = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const the = $$('.mon', luoi), o = $('#tim'), xep = $('#xep'), tuDau = $('#tieu-de-luoi').textContent;
  // Giữ từ tìm và cách xếp trên link, để bấm quay lại từ trang sản phẩm không mất.
  const ghiLink = () => {
    const q = new URLSearchParams(location.search), dat = (k, v) => v ? q.set(k, v) : q.delete(k);
    dat('tim', o.value.trim()); dat('xep', xep.value);
    history.replaceState(null, '', location.pathname + (q.size ? '?' + q : ''));
  };
  function tim(tu) {
    const chu = bo(tu).split(/\s+/).filter(Boolean); let n = 0;
    // Tên trước, từ khóa phụ (nguyên liệu, nhóm) sau; khớp trọn từ trước ("trà" không ra "tràm"), khớp một phần sau.
    const tron = d => t => { const tu = bo(d(t)).split(/[^a-z0-9]+/); return chu.every(c => tu.includes(c)); }, phan = d => t => chu.every(c => bo(d(t)).includes(c));
    const ten = t => t.dataset.tim, het = t => `${t.dataset.tim} ${t.dataset.tu}`;
    const khop = [tron(ten), phan(ten), tron(het), phan(het)].find(k => the.some(k)) || (() => false);
    the.forEach(t => { const co = khop(t); t.hidden = !co; n += co; });
    $('#tieu-de-luoi').textContent = tu ? `${n} sản phẩm cho "${tu}"` : tuDau;
    $('#tieu-de-luoi').classList.toggle('an-chu', !tu); // chỉ hiện khi đang tìm
    $('#khong-thay').hidden = n > 0; $('#hoi-shop').hidden = Boolean(tu); $('.xep').hidden = n < 2;
  }
  const timLai = () => {
    tim(o.value.trim()); ghiLink();
    if (scrollY > 200) scrollTo({ top: 0, behavior: 'instant' }); // đang ở cuối trang vẫn thấy kết quả
  };
  const sap = () => {
    const so = { ban: (a, b) => b.dataset.ban - a.dataset.ban, re: (a, b) => a.dataset.gia - b.dataset.gia, dat: (a, b) => b.dataset.gia - a.dataset.gia }[xep.value];
    (so ? [...the].sort(so) : the).forEach(t => luoi.insertBefore(t, $('#hoi-shop')));
  };
  $('#form-tim').addEventListener('submit', e => { e.preventDefault(); timLai(); o.blur(); }); // blur: đóng bàn phím điện thoại
  o.addEventListener('input', timLai);
  $('#bo-tim').addEventListener('click', () => { o.value = ''; timLai(); o.focus(); });
  xep.addEventListener('change', () => { sap(); ghiLink(); });
  const q = new URLSearchParams(location.search);
  if (q.get('xep')) { xep.value = q.get('xep'); if (xep.selectedIndex < 0) xep.value = ''; sap(); }
  if (q.get('tim')) { o.value = q.get('tim'); tim(o.value.trim()); }
});
