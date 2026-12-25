// Nhận đơn từ web và ghi vào Google Sheet. Cách cài: HUONG-DAN.md
const TEN_TRANG = 'Đơn hàng';
const COT = ['Thời gian', 'Mã đơn', 'Trạng thái', 'Họ tên', 'Điện thoại', 'Địa chỉ', 'Món đặt', 'Tiền hàng', 'Phí giao', 'Ghi chú', 'Nguồn'];

function doPost(e) {
  const khoa = LockService.getScriptLock();
  try {
    khoa.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    if (d.website) return traLoi({ ok: true }); // ô bẫy: chỉ máy tự động mới điền

    const sdt = String(d.sdt || '').replace(/\D/g, '');
    if (!/^0\d{9}$/.test(sdt) || !d.ten || !d.diaChi || !d.mon || !/^[A-Z0-9-]{6,30}$/.test(d.maDon || '')) {
      return traLoi({ ok: false, loi: 'thieu-thong-tin' });
    }

    const tep = SpreadsheetApp.getActiveSpreadsheet();
    let trang = tep.getSheetByName(TEN_TRANG);
    if (!trang) {
      trang = tep.insertSheet(TEN_TRANG);
      trang.appendRow(COT);
      trang.setFrozenRows(1);
    }
    // Khách bấm gửi hai lần thì không ghi trùng.
    const cuoi = trang.getLastRow();
    if (cuoi > 1) {
      const tu = Math.max(2, cuoi - 199);
      const ma = trang.getRange(tu, 2, cuoi - tu + 1, 1).getValues();
      if (ma.some(function (r) { return r[0] === d.maDon; })) return traLoi({ ok: true });
    }
    trang.appendRow([new Date(), d.maDon, 'Mới', chu(d.ten, 100), "'" + sdt, chu(d.diaChi, 300),
      chu(d.mon, 1500), Number(d.tamTinh) || 0,
      typeof d.phiGiao === 'number' ? d.phiGiao : 'Chờ báo', chu(d.ghiChu, 1000), chu(d.nguon, 200)]);
    return traLoi({ ok: true });
  } catch (loi) {
    console.error(loi);
    return traLoi({ ok: false, loi: 'he-thong' });
  } finally {
    khoa.releaseLock();
  }
}

// Cắt độ dài và chặn nội dung bị Sheet hiểu thành công thức.
function chu(v, dai) {
  const s = String(v || '').trim().slice(0, dai);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function traLoi(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
