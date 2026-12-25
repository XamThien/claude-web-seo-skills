// /san-pham/la-tam-dao-do/ -> /anh/chia-se/san-pham-la-tam-dao-do.jpg
export const tenAnhChiaSe = duong => `/anh/chia-se/${duong.split('/').filter(Boolean).join('-')}.jpg`;
