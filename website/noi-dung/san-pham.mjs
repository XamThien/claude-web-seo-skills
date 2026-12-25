// Nguồn: ho-so-san-pham.md. gia: null nghĩa là chưa chốt giá, web sẽ ghi "Liên hệ nhận giá".
// Giá từng loại đã được chủ shop xác nhận ngày 25/12/2026.
// Trang danh mục: h1, tieuDe, moTa (cho Google), dan (đoạn tư vấn dưới danh sách sản phẩm), gioiThieu (lưu ý dưới đoạn tư vấn), chon (bảng [nhu cầu, id món, cách dùng]), chiaSe (ảnh khi gửi link).
export const nhom = [
  { id: 'me-sau-sinh', h1: 'Lá tắm, lá xông cho mẹ sau sinh', tieuDe: 'Lá tắm, lá xông cho mẹ sau sinh | Thảo Mộc Nam Phú',
    moTa: 'So sánh lá tắm Dao Đỏ, nước cốt, lá xông, cốt gừng nghệ và trà vằng cho mẹ sau sinh: loại nào phải đun, loại nào pha ngay, giá và ai cần hỏi bác sĩ trước.',
    dan: 'Muốn tắm lá thì chọn túi lọc nếu có 5 đến 10 phút để đun, chọn nước cốt nếu cần pha ngay. Lá xông dùng để xông hơi toàn thân, cốt gừng nghệ để thoa ngoài da, trà vằng để uống. Sinh mổ hoặc còn vết khâu thì hỏi nơi bạn sinh trước.',
    chiaSe: ['la-tam-dao-do-va-la-kho', 'Túi lá tắm Dao Đỏ bên cạnh gói lá khô'],
    chon: [['Tắm lá, có thời gian đun', 'la-tam-dao-do', 'Đun 2 đến 3 túi với khoảng 2 lít nước, 5 đến 10 phút'], ['Tắm lá, cần nhanh', 'nuoc-cot', 'Pha 100ml với khoảng 30 lít nước ấm, không cần đun'], ['Xông hơi toàn thân', 'la-xong', 'Đun nửa gói với 2 đến 3 lít nước, xông tối đa 20 phút'], ['Thoa và massage cơ thể', 'cot-gung-nghe', 'Thấm khăn mềm, thoa lớp mỏng, tránh vết mổ và núm vú'], ['Uống ấm hằng ngày', 'tra-vang', 'Ủ 1 túi với khoảng 300ml nước nóng trong 10 phút']],
    gioiThieu: 'Người có bệnh tim mạch hoặc cao huyết áp không dùng nước cốt, và cần hỏi bác sĩ trước khi tắm lá hay xông.', mau: 'la-nhat', anh: 'la-xong', ten: 'Mẹ sau sinh', tomTat: 'Lá tắm, lá xông, cốt gừng nghệ' },
  { id: 'be-va-gia-dinh', h1: 'Thảo mộc tắm bé và ngâm chân', tieuDe: 'Thảo mộc tắm bé, ngâm chân cho gia đình | Nam Phú',
    moTa: 'Thảo mộc tắm bé túi lọc từ 1 tháng tuổi, thảo mộc ngâm chân cho người lớn và cốt gừng tràm pha loãng. Xem giá, cách dùng và ai cần hỏi bác sĩ.',
    dan: 'Tắm cho bé từ 1 tháng tuổi thì xem gói thảo mộc tắm bé dạng túi lọc. Người lớn muốn ngâm chân buổi tối thì chọn túi vải ngâm chân, đun 5 phút. Cốt gừng tràm là loại đậm đặc, luôn phải pha loãng và cần hỏi bác sĩ nhi trước khi dùng cho trẻ dưới 2 tuổi.',
    chiaSe: ['ngam-chan-hai-tui', 'Hai túi giấy thảo mộc ngâm chân và một túi vải'],
    chon: [['Tắm cho bé từ 1 tháng tuổi', 'tam-be', 'Dạng túi lọc, gói 15 hoặc 30 túi'], ['Ngâm chân cho người lớn', 'ngam-chan', 'Đun túi vải 5 phút với 1 đến 2 lít nước, không dùng cho trẻ nhỏ'], ['Pha nước tắm hoặc ngâm chân, không cần đun', 'cot-gung-tram', 'Pha loãng với nước ấm, trẻ dưới 2 tuổi hỏi bác sĩ nhi trước']],
    gioiThieu: 'Thảo mộc tắm bé dùng cho bé từ 1 tháng tuổi. Cốt gừng tràm phải pha loãng, không thoa trực tiếp lên da. Bé đang ốm hoặc da có vết trầy thì hỏi bác sĩ trước.', mau: 'nghe', anh: 'ngam-chan', ten: 'Bé và gia đình', tomTat: 'Tắm bé, ngâm chân' },
  { id: 'cham-soc-phu-nu', h1: 'Thảo dược xông ngâm và chậu xông', tieuDe: 'Thảo dược xông vùng kín, chậu xông gấp gọn | Nam Phú',
    moTa: 'Thảo dược xông ngâm dạng gói lọc và chậu xông đặt vừa bồn cầu bệt. Xem giá, cách dùng tránh bỏng, khi nào chưa nên xông. Che tên khi giao.',
    dan: 'Thảo dược xông ngâm là gói lọc để đun lấy nước. Chậu xông là dụng cụ đặt lên bồn cầu bệt để ngồi, giá chậu chưa gồm thảo dược. Đã có chậu sạch dùng riêng thì chỉ cần mua thảo dược. Shop che tên sản phẩm trên gói hàng khi giao.',
    chiaSe: ['xong-ngam-hop', 'Mặt trước hộp thảo dược xông ngâm'],
    chon: [['Đã có chậu, cần thảo dược', 'xong-ngam', 'Xông 2 gói hoặc ngâm rửa 1 gói với khoảng 1 lít nước'], ['Muốn ngồi trên bồn cầu bệt, không phải ngồi xổm', 'chau-xong', 'Một chậu gấp gọn kèm vòi bơm tay, không kèm thảo dược']],
    gioiThieu: 'Mẹ mới sinh hoặc đang có bệnh phụ khoa cần hỏi bác sĩ trước khi xông.', mau: 'gac', anh: 'nhom-phu-nu', ten: 'Chăm sóc phụ nữ', tomTat: 'Thảo dược xông ngâm, chậu xông' },
  { id: 'tra-va-lam-dep', h1: 'Trà thảo mộc, cốt nghệ và muối chườm mắt', tieuDe: 'Trà giảo cổ lam, cốt nghệ, muối chườm mắt | Nam Phú',
    moTa: 'Trà giảo cổ lam lá sen túi lọc, cốt nghệ hạt gấc cho da mặt và cây muối chườm mắt. Xem giá, cách dùng và ai không nên dùng từng loại.',
    dan: 'Nhóm này có ba sản phẩm dùng khác nhau: trà giảo cổ lam lá sen để uống, cốt nghệ hạt gấc để thoa da mặt, cây muối để chườm ấm quanh mắt. Đang uống thuốc tiểu đường, huyết áp hoặc thuốc chống đông thì hỏi bác sĩ trước khi uống trà.',
    chiaSe: ['tra-giao-co-lam-khay', 'Các gói trà giảo cổ lam lá sen bày trên khay'],
    chon: [['Trà túi lọc để uống', 'tra-giao-co-lam', 'Túi bọc riêng, tiện mang đi làm'], ['Thoa da mặt', 'cot-nghe-mat', 'Hai ngày thoa một lần, để 30 phút rồi rửa sạch'], ['Chườm ấm quanh mắt', 'muoi-mat', 'Làm ấm, thử độ nóng rồi chườm nhẹ']],
    gioiThieu: 'Trà giảo cổ lam không dùng cho người mang thai, cho con bú hoặc huyết áp thấp. Lần đầu dùng cốt nghệ, hãy thử trên một vùng da nhỏ.', mau: 'tra', anh: 'tra-giao-co-lam', ten: 'Trà và làm đẹp', tomTat: 'Cốt nghệ, muối chườm mắt, trà' },
];

const pl = (ma, ten, gia) => ({ ma, ten, gia });
// altThe: mô tả ảnh vuông trong tinh/anh/the/, đổi ảnh thì sửa theo.
// sao: điểm đánh giá của từng món trên Shopee ngày 25/12/2026, lấy từ ho-so-san-pham.md.
// daBan: số Shopee hiển thị ngày 25/12/2026.
export const sanPham = [
  { id: 'la-tam-dao-do', shopee: 11911516480, sao: 4.9, altThe: 'Túi giấy lá tắm Dao Đỏ sau sinh đặt trên lá khô', daBan: '5k+', nhom: 'me-sau-sinh', ten: 'Lá tắm Dao Đỏ', quyCach: '15 túi lọc, tắm được 5 đến 7 lần', trang: '/san-pham/la-tam-dao-do/',
    anh: 'la-tam-dao-do-va-la-kho', w: 1018, h: 767, alt: 'Túi lá tắm Dao Đỏ bên cạnh gói lá khô', tam: '0%',
    loai: [pl('la-tam-15', '15 túi lọc', 97320)] },
  { id: 'nuoc-cot', shopee: 23942509776, sao: 4.9, altThe: 'Ba chai nước cốt lá tắm Dao Đỏ màu nâu đỏ', daBan: '4k+', nhom: 'me-sau-sinh', ten: 'Nước cốt lá tắm Dao Đỏ', quyCach: 'Pha 100ml là tắm, không cần đun', mau: 'nau-nuoc-la', trang: '/san-pham/nuoc-cot-la-tam-dao-do/',
    anh: 'nuoc-cot-dao-do-ba-chai', w: 1018, h: 1018, alt: 'Ba chai nước cốt lá tắm Dao Đỏ màu nâu đỏ',
    loai: [pl('nuoc-cot-500', 'Chai 500ml', 79000), pl('nuoc-cot-1l', 'Chai 1 lít', 149000)] },
  { id: 'la-xong', shopee: 11419757415, sao: 4.9, altThe: 'Túi giấy lá xông thảo dược đặt trên lá khô', daBan: '2k+', nhom: 'me-sau-sinh', ten: 'Lá xông thảo dược', quyCach: 'Mỗi gói xông 2 đến 3 lần', trang: '/san-pham/la-xong-sau-sinh/', mau: 'oliu-la-kho',
    anh: 'la-xong-tui-giay', w: 718, h: 718, alt: 'Túi lá xông thảo dược đặt trên lá khô',
    loai: [pl('la-xong-1', '1 gói', 40000), pl('la-xong-2', '2 gói', 75000)] },
  { id: 'cot-gung-nghe', shopee: 12222836835, sao: 4.9, altThe: 'Chai cốt gừng nghệ hạt gấc cạnh bát cốt màu vàng nghệ', daBan: '3k+', nhom: 'me-sau-sinh', ten: 'Cốt gừng nghệ hạt gấc', quyCach: 'Thoa và massage cơ thể, hạ thổ 6 tháng', tam: '12%', trang: '/san-pham/cot-gung-nghe-hat-gac/',
    anh: 'cot-gung-nghe-chai', w: 1018, h: 1018, alt: 'Chai cốt gừng nghệ hạt gấc cạnh bát cốt màu vàng nghệ',
    loai: [pl('cot-gung-nghe-500', 'Chai 500ml', 79000), pl('cot-gung-nghe-1l', 'Chai 1 lít', 146021)] },
  { id: 'tra-vang', shopee: 24195983325, sao: 4.9, altThe: 'Túi giấy trà vằng sẻ và các gói trà túi lọc', daBan: '1k+', nhom: 'me-sau-sinh', ten: 'Trà vằng sẻ', quyCach: 'Nguyên liệu Hòa Bình, túi lọc pha uống', trang: '/san-pham/tra-vang-se-tui-loc/',
    loai: [pl('tra-vang-40', '40 túi', 69000), pl('tra-vang-80', '80 túi', null), pl('tra-vang-120', '120 túi', 189000)] },

  { id: 'ngam-chan', shopee: 13327719936, sao: 4.9, altThe: 'Hai túi giấy thảo mộc ngâm chân và một túi vải buộc dây', daBan: '1k+', nhom: 'be-va-gia-dinh', ten: 'Thảo mộc ngâm chân', quyCach: 'Túi vải đun 5 phút, không phải lọc bã', trang: '/san-pham/thao-moc-ngam-chan/', mau: 'oliu-la-kho',
    anh: 'ngam-chan-hai-tui', w: 1024, h: 742, alt: 'Hai túi giấy thảo mộc ngâm chân và một túi vải', tam: '22%',
    loai: [pl('ngam-chan-15', '15 túi', 49000), pl('ngam-chan-30', '30 túi', 95000)] },
  { id: 'tam-be', shopee: 10011522150, sao: 4.9, altThe: 'Túi giấy thảo mộc tắm bé có ô nhìn thấy túi lọc', daBan: '5k+', nhom: 'be-va-gia-dinh', ten: 'Thảo mộc tắm bé', quyCach: 'Túi lọc, cho bé từ 1 tháng tuổi',
    loai: [pl('tam-be-15', '15 túi', 59000), pl('tam-be-30', '30 túi', 99000)] },
  { id: 'cot-gung-tram', shopee: 29015582496, sao: 4.9, altThe: 'Chai cốt gừng tràm khuynh diệp nhãn vàng', daBan: '887', nhom: 'be-va-gia-dinh', ten: 'Cốt gừng tràm khuynh diệp', quyCach: 'Pha loãng để tắm, không thoa trực tiếp', trang: '/san-pham/cot-gung-tram-khuynh-diep/',
    loai: [pl('cot-gung-tram-500', 'Chai 500ml', 79000)] },

  { id: 'xong-ngam', shopee: 11635774498, sao: 4.9, altThe: 'Hộp thảo dược xông ngâm màu xanh đậm in chữ vàng', daBan: '10k+', nhom: 'cham-soc-phu-nu', ten: 'Thảo dược xông ngâm', quyCach: 'Gói lọc tiện dùng, che tên khi giao', trang: '/san-pham/thao-duoc-xong-ngam/',
    loai: [pl('xong-ngam-15', '15 gói', 77820), pl('xong-ngam-30', '30 gói', null), pl('xong-ngam-60', '60 gói', null)] },
  { id: 'chau-xong', shopee: 20074205559, sao: 4.9, altThe: 'Chậu xông gấp gọn màu trắng xám kèm vòi', daBan: '5k+', nhom: 'cham-soc-phu-nu', ten: 'Chậu xông gấp gọn', quyCach: 'Đặt vừa bồn cầu bệt, kèm vòi', trang: '/san-pham/chau-xong-gap-gon/',
    loai: [pl('chau-xong-1', 'Chậu kèm vòi', 249000)] },

  { id: 'cot-nghe-mat', shopee: 12430994792, sao: 4.8, altThe: 'Tay cầm chai cốt nghệ hạt gấc loại nhỏ', daBan: '2k+', nhom: 'tra-va-lam-dep', ten: 'Cốt nghệ hạt gấc cho da mặt', quyCach: 'Hạ thổ 100 ngày, 2 ngày thoa một lần', trang: '/san-pham/cot-nghe-hat-gac-cho-mat/', mau: 'nau-nuoc-la',
    anh: 'cot-nghe-mat-chai', w: 1024, h: 1024, alt: 'Tay cầm chai cốt nghệ hạt gấc loại nhỏ',
    loai: [pl('cot-nghe-mat-100', 'Chai 100ml', 29000), pl('cot-nghe-mat-500', 'Chai 500ml', 89000)] },
  { id: 'muoi-mat', shopee: 23967991530, sao: 4.9, altThe: 'Ba cây muối chườm mắt bọc vải trắng', daBan: '706', nhom: 'tra-va-lam-dep', ten: 'Cây muối chườm mắt', quyCach: '1 cây, làm ấm rồi chườm', trang: '/san-pham/muoi-chuom-mat/',
    anh: 'muoi-chuom-mat-ba-cay', w: 532, h: 399, alt: 'Ba cây muối chườm bọc vải trắng trên khay thảo mộc',
    loai: [pl('muoi-mat-1', '1 cây', 54000)] },
  { id: 'tra-giao-co-lam', shopee: 6591838310, sao: 4.9, altThe: 'Các gói trà giảo cổ lam lá sen xếp vòng quanh đĩa trà khô', daBan: '5k+', nhom: 'tra-va-lam-dep', ten: 'Trà giảo cổ lam lá sen', quyCach: 'Không dùng khi mang thai, cho con bú hoặc huyết áp thấp', trang: '/san-pham/tra-giao-co-lam-la-sen/',
    loai: [pl('giao-co-lam-40', '40 túi', 79000), pl('giao-co-lam-80', '80 túi', null), pl('giao-co-lam-120', '120 túi', 199000)] },
];
