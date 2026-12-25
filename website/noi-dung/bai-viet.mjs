// Blog. Mỗi bài là một file trong noi-dung/blog/, tên file là đuôi link: /blog/<tên-file>/
// Thêm bài: chép một file có sẵn, đổi tên, sửa nội dung rồi chạy node build.mjs. Web tự xếp bài mới lên trước.
// Gắn sản phẩm: đặt một dòng riêng trong phần than, ngay sau đoạn nhắc tới món đó. Ảnh, giá, nút mua tự lấy từ san-pham.mjs.
//   [[san-pham:la-xong]]   nhiều món: [[san-pham:la-tam-dao-do,nuoc-cot]]   kèm lời dặn: [[san-pham:la-xong|Chỉ xông khi vết mổ đã lành.]]
import fs from 'node:fs';
import path from 'node:path';

// Chủ đề chưa có bài thì chưa hiện trên web. nhom: danh mục cửa hàng sẽ gợi ý các bài của chủ đề này.
export const chuDe = [
  { id: 'la-tam', ten: 'Lá tắm', nhom: 'me-sau-sinh', gioiThieu: 'Cách pha, chọn loại và những điều nên biết trước khi tắm lá.' },
  { id: 'xong', ten: 'Xông', nhom: 'me-sau-sinh', gioiThieu: 'Lá xông gồm những gì, xông thế nào và ai chưa nên xông.' },
  { id: 'me-o-cu', ten: 'Mẹ ở cữ', nhom: 'me-sau-sinh', gioiThieu: 'Dùng thảo mộc trong thời gian ở cữ: chọn sản phẩm nào, từ lúc nào.' },
  { id: 'cham-be', ten: 'Chăm bé', nhom: 'be-va-gia-dinh', gioiThieu: 'Những điều nên biết trước khi dùng thảo mộc cho bé.' },
  { id: 'tra-thao-moc', ten: 'Trà thảo mộc', nhom: 'tra-va-lam-dep', gioiThieu: 'Cách nhận biết, pha và bảo quản trà thảo mộc.' },
];

const thuMuc = path.join(import.meta.dirname, 'blog');
const tep = fs.readdirSync(thuMuc).filter(f => f.endsWith('.mjs')).sort();
const taoBai = await Promise.all(tep.map(async f => [f.slice(0, -4), (await import(`./blog/${f}`)).default]));

export const linkChuDe = id => `/blog/chu-de/${id}/`;
export const docBai = nguCanh => taoBai.map(([ma, tao]) => {
  const b = tao(nguCanh);
  const thieu = ['ten', 'tenNgan', 'tieuDe', 'moTa', 'tom', 'ngayDang', 'anh', 'than'].filter(k => !b[k]);
  if (thieu.length) throw new Error(`Bài blog/${ma}.mjs còn thiếu: ${thieu.join(', ')}`);
  if (!chuDe.some(c => c.id === b.chuDe)) throw new Error(`Bài blog/${ma}.mjs có chủ đề "${b.chuDe}" không nằm trong danh sách ở bai-viet.mjs`);
  return { ...b, ma, duong: `/blog/${ma}/`, ngaySua: b.ngaySua || b.ngayDang };
}).sort((a, b) => b.ngayDang.localeCompare(a.ngayDang));
