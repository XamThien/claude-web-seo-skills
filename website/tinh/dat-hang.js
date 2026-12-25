addEventListener('DOMContentLoaded', () => {
  const $ = i => document.getElementById(i);
  const gia = JSON.parse($('bang-gia').textContent);
  const [mienPhiTu, phiGiao] = JSON.parse($('phi-giao').textContent);
  const vnd = n => n.toLocaleString('de-DE') + 'đ';
  const don = {};
  for (const [m, n] of Object.entries(kho.doc('don', {}))) if (gia[m] && Number.isInteger(n) && n > 0) don[m] = Math.min(n, 99);

  const them = m => { if (gia[m]) don[m] = Math.min((don[m] || 0) + 1, 99); };
  const q = new URLSearchParams(location.search);
  if (q.get('them')) { them(q.get('them')); history.replaceState(null, '', location.pathname); }

  const nut = (chu, nhan, viec) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = chu; b.setAttribute('aria-label', nhan); b.dataset.viec = viec; return b; };
  function ve() {
    kho.ghi('don', don); capNhatSoMon();
    const ds = Object.entries(don);
    $('mon').replaceChildren(...ds.map(([m, n]) => {
      const [ten, loai, g] = gia[m], li = document.createElement('li');
      li.dataset.ma = m;
      const t = document.createElement('div'), b = document.createElement('b'), p = document.createElement('p');
      b.textContent = ten; p.textContent = `${loai}, ${g == null ? 'giá ưu đãi, shop trao đổi khi gọi lại' : vnd(g)}`; t.append(b, p);
      const s = document.createElement('div'); s.className = 'so';
      const c = document.createElement('span'); c.textContent = n;
      s.append(nut('−', `Bớt 1 ${ten}, ${loai}`, 'bot'), c, nut('+', `Thêm 1 ${ten}, ${loai}`, 'cong'), nut('Bỏ', `Bỏ ${ten}, ${loai} khỏi đơn`, 'bo'));
      li.append(t, s); return li;
    }));
    $('don-trong').hidden = ds.length > 0;
    $('tong').textContent = ds.length ? cauTong() : '';
  }
  const tamTinh = () => Object.entries(don).reduce((a, [m, n]) => a + (gia[m][2] || 0) * n, 0);
  const canHoiGia = () => Object.keys(don).some(m => gia[m][2] == null);
  // null: chưa biết phí vì đơn còn món chưa có giá và phần đã có giá chưa đủ mức miễn phí.
  const tinhPhi = () => tamTinh() >= mienPhiTu ? 0 : canHoiGia() ? null : phiGiao;
  function cauTong() {
    const t = tamTinh(), p = tinhPhi();
    if (p == null) return `Tiền hàng: ${t ? vnd(t) + ', ' : ''}chưa gồm món cần trao đổi giá. Shop báo phí giao khi gọi lại.`;
    const hang = `Tiền hàng: ${vnd(t)}${canHoiGia() ? ', chưa gồm món cần trao đổi giá' : ''}. `;
    if (p === 0) return hang + 'Miễn phí giao.';
    return hang + `Phí giao: ${vnd(p)}. Tổng: ${vnd(t + p)}. Mua thêm ${vnd(mienPhiTu - t)} để được miễn phí giao.`;
  }
  $('mon').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const m = b.closest('li').dataset.ma, v = b.dataset.viec;
    if (v === 'cong') them(m);
    if (v === 'bot' && --don[m] < 1) delete don[m];
    if (v === 'bo') delete don[m];
    ve();
    ($('mon').querySelector(`[data-ma="${m}"] [data-viec="${v}"]`) || $('chon')).focus();
  });
  $('nut-them').addEventListener('click', () => { them($('chon').value); kq.textContent = ''; ve(); });

  const f = $('form-dat'), kq = f.querySelector('.ket-qua'), o = [...f.querySelectorAll('[required]')];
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

  let maDon = '';
  f.addEventListener('submit', async e => {
    e.preventDefault(); kq.textContent = '';
    const sai = o.filter(i => !kiemTra(i));
    if (!Object.keys(don).length) { kq.textContent = 'Đơn chưa có món nào. Chọn ít nhất một món rồi gửi lại.'; $('chon').focus(); return; }
    if (sai.length) { sai[0].focus(); return; }
    const d = new Date();
    maDon ||= 'NP' + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' + Math.random().toString(36).slice(2, 7).toUpperCase().padEnd(5, '0');
    const link = document.body.dataset.nhanDon, b = f.querySelector('[type=submit]');
    const goi = { maDon, ten: $('ten').value, sdt: so($('sdt').value), diaChi: $('dc').value, ghiChu: $('gc').value, website: $('website').value,
      mon: Object.entries(don).map(([m, n]) => `${n} x ${gia[m][0]}, ${gia[m][1]}`).join('\n'), tamTinh: tamTinh(), phiGiao: tinhPhi() ?? 'Chờ báo', nguon: kho.doc('nguon', 'Vào thẳng') };
    if (!link) { kq.textContent = `Thông tin đã đủ. Đây là bản chạy thử nên đơn chưa được gửi. Nguồn ghi nhận: ${goi.nguon}.`; return; }
    b.disabled = true; b.textContent = 'Đang gửi đơn';
    try {
      // text/plain để trình duyệt gửi thẳng tới Apps Script, không hỏi trước (CORS preflight).
      const r = await fetch(link, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(goi), signal: AbortSignal.timeout(30000) });
      if (!(await r.json()).ok) throw new Error('tu choi');
      for (const m of Object.keys(don)) delete don[m];
      ve(); $('khu-dat').hidden = true; $('ma-don').textContent = maDon; $('xong').hidden = false; $('xong').focus();
    } catch {
      kq.textContent = 'Chưa gửi được đơn. Kiểm tra mạng rồi bấm gửi lại, hoặc đặt qua Zalo ở cuối trang. Thông tin bạn nhập vẫn còn.';
    } finally { b.disabled = false; b.textContent = 'Gửi đơn đặt hàng'; }
  });
  $('khu-dat').hidden = false; ve();
});
