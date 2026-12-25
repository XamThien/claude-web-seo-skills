addEventListener('DOMContentLoaded', () => {
  const $ = i => document.getElementById(i);
  const gia = JSON.parse($('bang-gia').textContent);
  const [mienPhiTu, phiGiao] = JSON.parse($('phi-giao').textContent);
  const vnd = n => n.toLocaleString('de-DE') + 'đ';
  const don = {};
  for (const [m, n] of Object.entries(kho.doc('don', {}))) if (gia[m] && Number.isInteger(n) && n > 0) don[m] = Math.min(n, 99);

  const them = (m, n = 1) => { if (gia[m]) don[m] = Math.min((don[m] || 0) + n, 99); };
  const q = new URLSearchParams(location.search);
  if (q.get('them')) { them(q.get('them'), Math.max(parseInt(q.get('sl'), 10) || 1, 1)); history.replaceState(null, '', location.pathname); }

  const tao = (the, chu = '', lop = '') => { const e = document.createElement(the); e.textContent = chu; if (lop) e.className = lop; return e; };
  const nut = (chu, nhan, viec, tat = false) => { const b = tao('button', chu); b.type = 'button'; b.setAttribute('aria-label', nhan); b.dataset.viec = viec; b.disabled = tat; return b; };
  function ve() {
    kho.ghi('don', don); capNhatSoMon();
    const ds = Object.entries(don), co = ds.length > 0;
    $('mon').replaceChildren(...ds.map(([m, n]) => {
      const [ten, loai, g, id] = gia[m], li = tao('li'), a = tao('img'), t = tao('div', '', 'ten-mon'), s = tao('div', '', 'so'), k = tao('div', '', 'bo-dem');
      li.dataset.ma = m;
      a.src = `/anh/the/${id}.webp`; a.alt = ''; a.width = a.height = 72;
      t.append(tao('b', ten), tao('p', g == null ? loai : `${loai}, ${vnd(g)}`));
      k.append(nut('−', `Bớt 1 ${ten}, ${loai}`, 'bot', n < 2), tao('span', n), nut('+', `Thêm 1 ${ten}, ${loai}`, 'cong', n > 98));
      s.append(k, nut('Xóa', `Xóa ${ten}, ${loai} khỏi giỏ hàng`, 'bo'));
      li.append(a, t, tao('p', g == null ? 'Shop báo giá' : vnd(g * n), 'thanh-tien'), s); return li;
    }));
    $('don-trong').hidden = co; $('form-dat').hidden = $('tom-tat').hidden = $('chon-tiep').hidden = !co;
    $('tong').replaceChildren(...dongTien());
    const thieu = mienPhiTu - tamTinh();
    $('con-thieu').hidden = tinhPhi() !== phiGiao;
    $('con-thieu').firstElementChild.textContent = `Mua thêm ${vnd(thieu)} để được miễn phí giao hàng.`;
    $('con-thieu').querySelector('i').style.width = `${Math.max(0, 100 - thieu / mienPhiTu * 100)}%`;
  }
  // Chỉ gọi khi khách đổi đơn, để trình đọc màn hình không đọc lại lúc mới mở trang.
  const docTong = () => { $('doc-tong').textContent = [...$('tong').children].map(d => [...d.children].map(e => e.textContent).join(': ')).join('. '); };
  const tamTinh = () => Object.entries(don).reduce((a, [m, n]) => a + (gia[m][2] || 0) * n, 0);
  const canHoiGia = () => Object.keys(don).some(m => gia[m][2] == null);
  // null: chưa biết phí vì đơn còn món chưa có giá và phần đã có giá chưa đủ mức miễn phí.
  const tinhPhi = () => tamTinh() >= mienPhiTu ? 0 : canHoiGia() ? null : phiGiao;
  function dongTien() {
    const t = tamTinh(), p = tinhPhi(), hoi = canHoiGia(), dong = (ten, so, lop) => { const d = tao('div', '', lop); d.append(tao('dt', ten), tao('dd', so)); return d; };
    return [
      dong('Tiền hàng', t ? vnd(t) : 'Shop báo giá'),
      ...(hoi && t ? [dong('Sản phẩm chưa có giá', 'Shop báo giá')] : []),
      dong('Phí giao', p == null ? 'Shop báo khi gọi' : p ? vnd(p) : 'Miễn phí'),
      ...(hoi ? (t ? [dong('Tạm tính', vnd(t + (p || 0)), 'tong')] : []) : [dong('Tổng cộng', vnd(t + p), 'tong')]),
    ];
  }
  let hoan; // món vừa bỏ, để khách lấy lại nếu bấm nhầm
  const anHoan = () => { hoan = null; $('vua-bo').hidden = true; };
  $('mon').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const m = b.closest('li').dataset.ma, v = b.dataset.viec;
    anHoan();
    if (v === 'cong') them(m);
    if (v === 'bot' && don[m] > 1) don[m]--;
    if (v === 'bo') {
      hoan = [m, don[m]]; delete don[m];
      $('vua-bo').firstElementChild.textContent = `Đã xóa ${gia[m][0]}, ${gia[m][1]}.`; $('vua-bo').hidden = false;
    }
    ve(); docTong();
    const dich = v === 'bo' ? $('vua-bo').querySelector('button')
      : $('mon').querySelector(`[data-ma="${m}"] [data-viec="${v}"]:enabled`) || $('mon').querySelector(`[data-ma="${m}"] [data-viec="${v === 'bot' ? 'cong' : 'bot'}"]`);
    dich.focus();
  });
  $('vua-bo').querySelector('button').addEventListener('click', () => {
    const [m, n] = hoan; don[m] = n; anHoan(); ve(); docTong();
    $('mon').querySelector(`[data-ma="${m}"] [data-viec="bo"]`).focus();
  });

  const f = $('form-dat'), kq = $('ket-qua'), o = [...f.querySelectorAll('[required]')];
  const so = v => v.replace(/[\s.\-()]/g, '').replace(/^\+?84(?=\d{9}$)/, '0');
  const hopLe = i => i.id === 'sdt' ? /^0\d{9}$/.test(so(i.value)) : i.value.trim() !== '';
  function kiemTra(i) {
    const ok = hopLe(i), id = i.id + '-loi', gy = $(i.id + '-gy'); let l = $(id);
    if (!ok && !l) { l = document.createElement('p'); l.id = id; l.className = 'bao-loi'; l.textContent = i.dataset.loi; i.after(l); }
    if (ok && l) l.remove();
    i.setAttribute('aria-invalid', !ok);
    const mo = [ok ? '' : id, gy ? gy.id : ''].filter(Boolean).join(' ');
    mo ? i.setAttribute('aria-describedby', mo) : i.removeAttribute('aria-describedby');
    return ok;
  }
  o.forEach(i => {
    i.addEventListener('blur', () => { if (i.value || i.hasAttribute('aria-invalid')) kiemTra(i); });
    i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') kiemTra(i); });
  });

  // Chữ nhập dở giữ trong thẻ web này, để khách sang cửa hàng chọn thêm rồi quay lại không phải gõ lại.
  const oNhap = ['ten', 'sdt', 'dc', 'gc'].map($);
  try { const cu = JSON.parse(sessionStorage.getItem('nhap')) || {}; oNhap.forEach(i => { if (cu[i.id]) i.value = cu[i.id]; }); } catch {}
  f.addEventListener('input', () => { try { sessionStorage.setItem('nhap', JSON.stringify(Object.fromEntries(oNhap.map(i => [i.id, i.value])))); } catch {} });

  let maDon = '';
  f.addEventListener('submit', async e => {
    e.preventDefault(); kq.textContent = '';
    const sai = o.filter(i => !kiemTra(i));
    if (!Object.keys(don).length) { kq.textContent = 'Giỏ hàng chưa có sản phẩm nào. Vui lòng chọn ít nhất một sản phẩm rồi gửi lại.'; $('don-trong').querySelector('a').focus(); return; }
    if (sai.length) { sai[0].focus(); return; }
    const d = new Date();
    maDon ||= 'NP' + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' + Math.random().toString(36).slice(2, 7).toUpperCase().padEnd(5, '0');
    const link = document.body.dataset.nhanDon, b = $('nut-gui');
    const goi = { maDon, ten: $('ten').value, sdt: so($('sdt').value), diaChi: $('dc').value.trim().replace(/\s*\n\s*/g, ', '), ghiChu: $('gc').value, website: $('website').value,
      mon: Object.entries(don).map(([m, n]) => `${n} x ${gia[m][0]}, ${gia[m][1]}`).join('\n'), tamTinh: tamTinh(), phiGiao: tinhPhi() ?? 'Chờ báo', nguon: kho.doc('nguon', 'Vào thẳng') };
    if (!link) { kq.textContent = `Thông tin đã đủ. Đây là bản chạy thử nên đơn chưa được gửi. Nguồn ghi nhận: ${goi.nguon}.`; return; }
    b.disabled = true; b.textContent = 'Đang gửi đơn';
    try {
      // text/plain để trình duyệt gửi thẳng tới Apps Script, không hỏi trước (CORS preflight).
      const r = await fetch(link, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(goi), signal: AbortSignal.timeout(30000) });
      if (!(await r.json()).ok) throw new Error('tu choi');
      $('xong-mon').replaceChildren(...goi.mon.split('\n').map(x => tao('li', x))); $('xong-tong').replaceChildren(...dongTien()); $('xong-sdt').textContent = goi.sdt;
      for (const m of Object.keys(don)) delete don[m];
      try { sessionStorage.removeItem('nhap'); } catch {}
      ve(); $('khu-dat').hidden = true; $('ma-don').textContent = maDon; $('xong').hidden = false; $('xong').focus();
    } catch {
      kq.textContent = 'Chưa gửi được đơn. Vui lòng kiểm tra mạng rồi gửi lại, hoặc đặt qua Zalo ở bên dưới. Thông tin bạn nhập vẫn còn.';
    } finally { b.disabled = false; b.textContent = 'Gửi đơn đặt hàng'; }
  });
  $('khu-dat').hidden = false; ve();
});
