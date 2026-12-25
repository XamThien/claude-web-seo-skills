// Sửa các dòng dưới đây khi web chạy thật, rồi chạy lại: node build.mjs
export default {
  tenShop: 'Thảo Mộc Xanh Nam Phú',
  diaChi: 'Nam Phú, Phú Xuyên, Hà Nội',
  maSoThue: '8507025334-001',
  zalo: '0395.021.392',
  shopee: 'https://shopee.vn/thaomocxanh_vietnam',
  // Đơn từ mienPhiTu trở lên được miễn phí giao, đơn nhỏ hơn tính phiGiao (đồng).
  mienPhiTu: 50000,
  phiGiao: 15000,
  // Tên page Facebook, ví dụ 'thaomocnamphu'. Để trống thì nút Messenger tự ẩn.
  pageFacebook: '',
  // Link Web App của Google Apps Script (xem google-sheet/HUONG-DAN.md). Để trống thì form chỉ chạy thử, không gửi đơn.
  linkNhanDon: '',
  // Tên miền thật, không có dấu / ở cuối.
  tenMien: 'http://localhost:4321',
  // Chỉ đổi thành true khi đã có tên miền thật và muốn Google lập chỉ mục.
  choGoogleVao: false,
};
