import { useState } from "react";
import { Search, MapPin, AlertCircle, Settings, Plus, Trash2, ChevronRight, ArrowRight } from "lucide-react";

// ---------------------------------------------------------------------------
// DU LIEU GOC - so hoa tu tai lieu anh chup (nguon su that duy nhat ve gia)
// He thong nay la ve HA NOI <-> NINH BINH. Cac diem Ha Noi la diem don/tra
// tai Ha Noi (region HANOI), khong phai vung gia Ninh Binh.
// ---------------------------------------------------------------------------

const HANOI_LOCATIONS = [
  { name: "Chung cư N9 Khu Đô Thị Đồng Tàu, Hoàng Mai, Hà Nội", type: "Văn phòng", surcharge: 0, surchargeScope: null },
  { name: "77 Phố Vọng, Đồng Tâm, Hai Bà Trưng, Hà Nội", type: "Điểm đón/trả", surcharge: 0, surchargeScope: null },
  { name: "59 Nguyễn Quốc Trị, Trung Hòa, Cầu Giấy, Hà Nội", note: "Cạnh Big C Thăng Long", type: "Văn phòng", surcharge: 0, surchargeScope: null },
  { name: "55 Nguyễn Hoàng, Mỹ Đình, Nam Từ Liêm, Hà Nội", type: "Điểm đón/trả", surcharge: 10000, surchargeScope: "all" },
  { name: "291 Lê Duẩn, Đống Đa, Hà Nội", type: "Điểm đón/trả", surcharge: 0, surchargeScope: null },
  { name: "8 Tôn Thất Thuyết, Mỹ Đình, Nam Từ Liêm, Hà Nội", type: "Điểm đón/trả", surcharge: 10000, surchargeScope: "all" },
  { name: "286 Nguyễn Xiển", type: "Điểm đón/trả", surcharge: 10000, surchargeScope: "nho_quan_gia_vien" },
  { name: "Khách sạn Mường Thanh - Linh Đàm", type: "Điểm đón/trả", surcharge: 10000, surchargeScope: "nho_quan_gia_vien" },
  { name: "Chung cư Kim Văn Kim Lũ", type: "Điểm đón/trả", surcharge: 10000, surchargeScope: "nho_quan_gia_vien" },
];

const INITIAL_ZONES = [
  {
    id: "z1", district: null,
    route: "Yên Khang - Yên Đông - Yên Hàng - Yên Trị - Yên Mỹ",
    label: "GIÁ 170K/200K - YÊN KHANG - YÊN ĐÔNG - YÊN HÀNG - YÊN TRỊ - YÊN MỸ",
    fares: [{ key: "base_fare", amount: 170000 }, { key: "fare_type_2", amount: 200000 }],
    locations: [
      { name: "Công Cẩm, Mễ Hạ, UB xã, công Mỹ Thọ" },
      { name: "Yên Thắng", note: "ngã 4 Yên Thắng, làng Phú Đô, làng Phú Quang, trường Đỗ Huy Liệu, thôn Trại Dương, thôn Dương Hội, thôn Tam Quang (đón ở cổng làng)" },
      { name: "Yên Đông", note: "chợ 17 Yên Đông, mặt đường Xóm 15, 16, UB Yên Đông, chợ Nấp, dốc Võng" },
      { name: "Yên Trị", note: "đón trả tại 1 điểm tại Cổng quay 299", restriction: "only_at_point" },
      { name: "Yên Lương", note: "Trại đường chính, thôn Phúc Chỉ, Lương Xá, UB xã, Hoàng Mẫu, Nhân Nghĩa, Thụy Nội, khu vui chơi Victory, chùa Từ Vinh" },
      { name: "Đường Tân Huy Liệu" },
      { name: "Đường Lương Khánh Thiện" },
      { name: "Đường Lương Huy Vinh" },
      { name: "Đường 56", note: "từ gác chân đi vào 2km", restriction: "distance_limit" },
      { name: "Làng Cói Sơn", note: "từ Cổng cấp 3 Lương Thế Vinh vào đến nghĩa trang thì trần" },
      { name: "Làng Cói" },
      { name: "Làng Mỹ Côi, Vạn Cói", note: "đón tại ngã 3 chợ Hoàng UB cũ", restriction: "only_at_point" },
    ],
  },
  {
    id: "z2", district: null,
    route: "Tràng An - Tam Cốc - Yên Lộc",
    label: "GIÁ 170K/200K - KHU VỰC: TRÀNG AN - TAM CỐC - YÊN LỘC",
    fares: [{ key: "base_fare", amount: 170000 }, { key: "fare_type_2", amount: 200000 }],
    locations: [
      { name: "Đường Tân Huy Liệu" },
      { name: "Đường Lương Khánh Thiện" },
      { name: "Đường Lương Vinh" },
      { name: "Đường 56", note: "từ gác chân đi vào 2km", restriction: "distance_limit" },
      { name: "Làng Cói Sơn", note: "từ Cổng cấp 3 Lương Thế Vinh vào đến nghĩa trang thì trần" },
      { name: "Làng Cói" },
      { name: "Làng Mỹ Côi, Vạn Cối", note: "đón tại ngã 3 chợ Hoàng UB cũ", restriction: "only_at_point" },
    ],
  },
  {
    id: "z3", district: null,
    route: "Yên Cường - Yên Lộc",
    label: "GIÁ 170K/200K - YÊN CƯỜNG - YÊN LỘC (Đón được đường)",
    fares: [{ key: "base_fare", amount: 170000 }, { key: "fare_type_2", amount: 200000 }],
    locations: [
      { name: "Yên Cường", note: "Cầu Tống Yên Cường, Cầu 3 Phạm Văn Nghệ, thôn Đông Hậu, thôn Đồng Bằng, thôn Đoài, thôn Xá, chiều đi vào 700m", restriction: "distance_limit" },
      { name: "Yên Lộc", note: "đón trả tại 4 Mẫu Lực, xóm Ngòi trên – Nguồn dưới, trục đường Dứa, UB xã, ngã 4 Mậu Lực, đón trả 4 Mậu Lực đi vào trong vòng 3km", restriction: "distance_limit" },
    ],
  },
  {
    id: "z4", district: null,
    route: "Đồng Cao - Yên Nhân - Yên Phục",
    label: "GIÁ 200K/250K - ĐỒNG CAO (PHÍA ĐỒNG CAO) - YÊN NHÂN - YÊN PHỤC",
    fares: [{ key: "base_fare", amount: 200000 }, { key: "fare_type_2", amount: 250000 }],
    locations: [
      { name: "Yên Nhân", note: "dọc đường, từ dốc Võng xuống đến xóm 5" },
      { name: "Phá Đồng Cao" },
      { name: "Cây xăng Đồng Cao" },
      { name: "Yên Phục", note: "chỉ đón trả ở cổng Đồng Cao", restriction: "only_at_point" },
    ],
  },
  {
    id: "z5", district: null,
    route: "Yên Ý - Yên Bảng",
    label: "GIÁ 160K/190K - KHU VỰC: YÊN Ý - YÊN BẢNG",
    fares: [{ key: "base_fare", amount: 160000 }, { key: "fare_type_2", amount: 190000 }],
    locations: [
      { name: "Agribank Yên Bảng", note: "chưa lục / NEEDS_VERIFICATION" },
      { name: "Nhà nghỉ Sơn Lam" },
      { name: "Cây xăng Yên Bảng, CX Yên Quang (CX Cao Bộ)" },
      { name: "Cao Bộ" },
    ],
  },
  {
    id: "z6", district: null,
    route: "Yên Tiến - Yên Hồng - Tân Lâm - Tổng Xá",
    label: "GIÁ 160K/190K - KHU VỰC: YÊN TIẾN - YÊN HỒNG - TT LÂM - TỔNG XÁ",
    fares: [{ key: "base_fare", amount: 160000 }, { key: "fare_type_2", amount: 190000 }],
    locations: [
      { name: "Ga Cát Đằng, ngã 3 Cát Đằng" },
      { name: "Thôn Đồng Giang", note: "đường trục chính" },
      { name: "Làng Cát Đằng", note: "cổng làng, cầu đến Yên Tiến" },
      { name: "Thượng thôn", note: "từ mặt đường 10 vào đến Cổng làng", restriction: "distance_limit" },
      { name: "Làng Chiêng", note: "từ mặt đường vào đến ngã 4 Trung Tiên", restriction: "distance_limit" },
      { name: "TT Lam", note: "chợ Lam, từ mặt đường 10 vào đến trường tiểu học", restriction: "distance_limit" },
      { name: "Cổng làng Văn Điển", note: "đi vào các trục A, B, C, D" },
      { name: "Ngã 4 Phúc Vân", note: "ngã cây vàng, ngã cây xanh, xe máy Honda Vũ Minh" },
      { name: "Yên Hồng - Làng Đồng", note: "ngã vào đến Giếng" },
      { name: "Tổng Xá", note: "Đền Tổng Xá, ngã 3 cây đa" },
      { name: "Cô Liễu", note: "khu vực bệnh viện, có các tuyến liên quan / NEEDS_VERIFICATION" },
    ],
  },
  {
    id: "z7", district: null,
    route: "La Xuyên (Yên Ninh) - Cầu Tào",
    label: "GIÁ 160K/190K - KHU VỰC: LA XUYÊN (YÊN NINH) - CẦU TÀO",
    fares: [{ key: "base_fare", amount: 160000 }, { key: "fare_type_2", amount: 190000 }],
    locations: [
      { name: "Chùa Lễ, chợ La Xuyên, nhà văn hóa La Xuyên", note: "đối diện chùa La Xuyên, ngã ba công mặt" },
      { name: "Đình Lưu, bến xe" },
      { name: "Đầu làng Trình Xá", note: "mặt đường 10 → Cầu Tào" },
    ],
  },
  {
    id: "z8", district: null,
    route: "Yên Ninh (Làng Lư Phong) - Xứu Trong - Làng Trình Xá - Yên Mỹ",
    label: "GIÁ 170K/200K - KHU VỰC: YÊN NINH (LÀNG LƯ PHONG) - XỨU TRONG - LÀNG TRÌNH XÁ - YÊN MỸ",
    fares: [{ key: "base_fare", amount: 170000 }, { key: "fare_type_2", amount: 200000 }],
    locations: [
      { name: "Làng Lư Phong", note: "Bồ Hồ, đình Lư Phong, Ninh Xá thường" },
      { name: "Làng Trình Xá", note: "Tỉnh Xá, đón từ đường 10 đi vào 1km", restriction: "distance_limit" },
      { name: "Yên Mỹ", note: "Yên Thịnh, đường 12" },
    ],
  },
  {
    id: "z9", district: null,
    route: "Yên Bình - Yên Phong",
    label: "GIÁ 170K/200K - YÊN BÌNH - YÊN PHONG",
    fares: [{ key: "base_fare", amount: 170000 }, { key: "fare_type_2", amount: 200000 }],
    locations: [
      { name: "Yên Bình", note: "các điểm liên quan trong khu vực" },
      { name: "Đốc đường 12" },
      { name: "Các điểm cầu, làng và đường thuộc tuyến Yên Bình - Yên Phong" },
    ],
  },
  {
    id: "z10", district: null,
    route: "Cúc Phương",
    label: "KHU VỰC CÚC PHƯƠNG (giá NEEDS_VERIFICATION - tài liệu chưa ghi rõ mức giá)",
    fares: [],
    locations: [
      { name: "Cổng rừng Cúc Phương", note: "Nhà hàng Thảo Linh - CP" },
      { name: "Khu resort VENADA Cúc Phương" },
      { name: "Mầm non Cúc Phương + Bái Cúc Phương" },
      { name: "Chợ Đập" },
      { name: "Dốc đoạn thác, nhà máy nước khu Cúc Phương" },
      { name: "Khu đón thôn Sâm" },
      { name: "Xã Sơn Lai" },
      { name: "UB Cúc Phương" },
      { name: "Dốc Quèn Thạch", note: "trở vào Cúc Phương" },
      { name: "Sơn Tràng An" },
      { name: "Thung Án" },
      { name: "Sơn Lai, nhà máy sơn lại, chợ Quang", note: "khoảng 2 chuyến cuối" },
    ],
  },
  {
    id: "z11", district: "Gia Viễn",
    route: "Gia Viễn",
    label: "GIÁ VÉ 180K/220K - CÁC ĐIỂM ĐÓN TRẢ KHU VỰC GIA VIỄN",
    fares: [{ key: "base_fare", amount: 180000 }, { key: "fare_type_2", amount: 220000 }],
    locations: [
      { name: "Trung tâm thị trấn Me", note: "phố Mê, phố Yên Yết, phố Thống Nhất, Mỹ Trung, P. Tam Mỹ, P. Mỹ Cát, trạm xe buýt Yên Viên / NEEDS_VERIFICATION tên chính xác" },
      { name: "Xã Gia Viễn", note: "trục UB, công làng Kinh Thức, trường Gia Viễn A, công làng Đoan Bình, KCN Gia Phú" },
      { name: "Xã Gia Vượng", note: "trục đường 477" },
      { name: "Xã Gia Tân" }, { name: "Xã Gia Thắng" }, { name: "Xã Gia Hưng" },
      { name: "Xã Gia Hòa" }, { name: "Xã Gia Minh" }, { name: "Xã Gia Phong" },
      { name: "Xã Gia Trấn" }, { name: "Xã Gia Thanh" }, { name: "Xã Gia Xuân" },
      { name: "Xã Gia Lập" }, { name: "Xã Gia Phương" },
      { name: "Sơn Lai, nhà máy sơn lại, chợ Quang", note: "không nhận 2 chuyến cuối", restriction: "excluded_trips" },
    ],
  },
  {
    id: "z12", district: "Gia Viễn",
    route: "Gia Viễn (nhóm 2)",
    label: "GIÁ VÉ 200K/240K - GIA VIỄN",
    fares: [{ key: "base_fare", amount: 200000 }, { key: "fare_type_2", amount: 240000 }],
    locations: [
      { name: "Xã Gia Hưng" }, { name: "Xã Gia Viễn" }, { name: "Xã Gia Lập" }, { name: "Xã Gia Phương" },
      { name: "Xã Gia Tân" }, { name: "Xã Gia Thịnh" }, { name: "Xã Gia Thanh" }, { name: "Xã Gia Vân" },
      { name: "Xã Gia Vượng" }, { name: "Xã Gia Hòa" }, { name: "Xã Gia Tiến" },
    ],
  },
  {
    id: "z13", district: "Nho Quan",
    route: "Nho Quan (trung tâm)",
    label: "GIÁ VÉ 180K/220K - CÁC ĐIỂM ĐÓN TRẢ KHU VỰC NHO QUAN",
    fares: [{ key: "base_fare", amount: 180000 }, { key: "fare_type_2", amount: 220000 }],
    locations: [
      { name: "Trung tâm thị trấn Nho Quan", note: "Tân Tiến, Tân Lập, Hoè Thị, Hồng Lai, Nam Giang, Bắc Sơn, Ngã 3 Đuôi Cá, Ngã 4 Cúc Phương, Đông Tâm, Tân Nhất, Khu đô thị mới Nho Quan; phố: Lương Văn Thắng, Lương Văn Tự, Trương Hán Siêu, Đinh Tất Miễn" },
      { name: "Xã Đồng Phong", note: "Phong Lai, Lạng Uyên, Làng Cói, Trạm điện 500, Tiểu Thượng Hà, Trại Lão" },
      { name: "Xã Văn Phong", note: "Cầu Mơ, Trung Đồng, Chặt, Ngãi, An Thạch, Hội, Thượng Đồng" },
      { name: "Xã Lạng Phong", note: "Chợ Đồng Đinh, Sáo Thượng Hạ, Đá Thượng Hạ, Bạch Hoàn" },
      { name: "Xã Lạc Vân", note: "Riêng Tư Mỹ - 195K (NEEDS_VERIFICATION mức giá riêng); Thượng Lạc" },
      { name: "Xã Phú Sơn", note: "Thôn 1-7" },
      { name: "Xã Gia Tường", note: "Đàm Bái, Sơn Cao, Mỹ Quế, Ngọc Thụ, An Nội, Kiến Phong" },
      { name: "Xã Đức Long", note: "đón ngã 3 Đức Long, làng Phú Nhiêu, nhà nghỉ Đồng Tâm", restriction: "only_at_point" },
      { name: "Ngã 3 Phú Sơn / ngã 3 Chạ", note: "đường Đá Hạ, ngã tư Ngô Đồng Đội, Cầu Đức, ngã 3 Đức Long" },
    ],
  },
  {
    id: "z14", district: "Nho Quan",
    route: "Nho Quan (nhóm 2)",
    label: "GIÁ VÉ 200K/240K - NHO QUAN",
    fares: [{ key: "base_fare", amount: 200000 }, { key: "fare_type_2", amount: 240000 }],
    locations: [
      { name: "Xã Yên Quang", note: "Bống, San, Móng, Lả 1-2, Móng 1-2, Yên Thịnh, Yên Thái" },
      { name: "Xã Văn Phương", note: "Sui, Bền, Tiền Phương 1-2, Cổng 3 Cửa, Rồng, Xuân Viên, Bống Lai" },
      { name: "Xã Văn Phú", note: "Đồng Nang, Cầu Mí, Phú Lâm, Phú Linh" },
      { name: "Xã Thượng Hòa", note: "Chợ Hữu Thường, làng Vân Trung, chợ Văn Trinh, làng Đồng Đinh, Yên Chi, Bề Mặt" },
      { name: "Xã Thanh Lạc", note: "Xóm Mới, dọc đường, UB xã, Cầu Chùa, làng Mèn, Thanh Sơn" },
      { name: "Xã Thạch Bình", note: "Tiền Lữ, Lãi, nhà văn hóa / ngõ Ngọc Đô Về" },
      { name: "Xã Gia Lâm", note: "Kim Đôi" },
      { name: "Xã Xích Thổ", note: "Trung Chính" },
      { name: "Xã Gia Sơn", note: "Đình Mai, Xuân Long" },
      { name: "Xã Gia Thủy" },
      { name: "X18" },
    ],
  },
  {
    id: "z15", district: "Nho Quan",
    route: "Đồn Dương",
    label: "GIÁ VÉ 220K/260K",
    fares: [{ key: "base_fare", amount: 220000 }, { key: "fare_type_2", amount: 260000 }],
    locations: [
      { name: "Đồn Dương", note: "ngã tư Đồn Dương, bưu điện, công ty Sline" },
      { name: "Nhà hàng Oanh Liên", note: "Lô 299" },
      { name: "Ngọc Lương - Yên Thủy" },
      { name: "Tăng Thiết Giáp" },
      { name: "Cổng trung xã X18" },
    ],
  },
  {
    id: "z16", district: "Nho Quan",
    route: "Sơn Thành - Phú Lộc",
    label: "GIÁ VÉ 230K/270K",
    fares: [{ key: "base_fare", amount: 230000 }, { key: "fare_type_2", amount: 270000 }],
    locations: [
      { name: "Xã Sơn Thành", note: "dọc đường" },
      { name: "Xã Phú Lộc", note: "NVH các thôn" },
      { name: "Ngã 3 Rịa - Nho Quan A" },
      { name: "Dốc sườn bò" },
    ],
  },
  {
    id: "z17", district: "Nho Quan",
    route: "Quỳnh Lưu - Phú Long - Kỳ Phú",
    label: "GIÁ VÉ 250K/290K",
    fares: [{ key: "base_fare", amount: 250000 }, { key: "fare_type_2", amount: 290000 }],
    locations: [
      { name: "Xã Quỳnh Lưu", note: "Ngã 3 Anh Trôi, không nhận Quảng Lạc, Lai Các, Cầu Bến Nhảy", restriction: "excluded_trips" },
      { name: "Lô Đoàn 202, 241" },
      { name: "Xã Phú Long", note: "dọc đường, Cầu Bể Đôi Ngang" },
      { name: "Xã Kỳ Phú", note: "Hồ Đồng Chương, dọc đường chính, Trại Gấu" },
    ],
  },
];

// TP Ninh Bình: 32 diem liet ke nhung khong ro gia gan voi tung diem
const UNVERIFIED_ZONE = {
  id: "z0", district: null,
  route: "TP Ninh Bình (trung tâm)",
  label: "NEEDS_VERIFICATION - chưa rõ mức giá gắn với từng điểm (tài liệu có 3 nhóm giá: 170K/210K/350K/300K/380K, 190K/230K/350K, 190K/230K/350K nhưng không map rõ theo điểm)",
  fares: [],
  locations: [
    "TP Ninh Bình", "Bảng điện tử Ninh Khánh", "Ninh Mỹ (cổng chợ, ủy ban)", "Ninh Nhất (gác chuông, ủy ban)",
    "Ninh Tiến, Ninh Sơn, cầu Lim, Phú Trì", "Bích C (Ninh Phong - chùa Phúc Lộc, cầu Vừng Trám)",
    "Cây xăng Hoàng Hà", "Chợ đá Ninh Mỹ", "Cầu Vom", "Cầu Yên", "UB Ninh Khang, Bạch Cừ",
    "UB Ninh Xuân, mầm non Ninh Xuân", "UB Ninh Thắng", "UB Ninh Hòa", "UB Ninh Phúc",
    "KCN Phúc Sơn, cty điện tử MCNEX", "Tràng An - Tam Cốc - Hang Múa", "Khánh Hòa, chợ Dầu - chùa Dầu",
    "Khánh Phú, chợ Vệ", "Khánh An", "Hàm Rồng", "Ninh Giang, Hoa Lư",
    "Công Lai Văn, Lạc Mai, Nature Garden Ecology, Ninh Bình Green Farmstay",
    "Công địa Ninh Vân (chỉ đón trả cổng đá), cây xăng Tân Dương", "Cầu Võ", "Bến Việc",
    "Khánh Cư, ngã ba Thông", "Ngã 3 Thành Sơn, cây xăng Nguyễn Hà", "Tràng An Cổ - Bích Động",
    "Ninh An", "Trường Yên (Vua Đinh Lê, chợ Trường Yên)", "Tràng An Riverside - Tam Cốc Lamontagne - Your Home",
  ].map((name) => ({ name })),
};

const ALL_ZONES = [UNVERIFIED_ZONE, ...INITIAL_ZONES];

const RESTRICTION_LABEL = {
  only_at_point: "Chỉ đón/trả tại một điểm cố định",
  distance_limit: "Giới hạn khoảng cách vào sâu",
  excluded_trips: "Không nhận ở một số chuyến",
};

const DEFAULT_ADVANCE_MINUTES = 30;

// ---------------------------------------------------------------------------
// TIEN ICH SO KHOP VI TRI (thay Google Maps Geocoding khi chua co API key)
// ---------------------------------------------------------------------------

function normalize(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Xay chi muc tim kiem gop ca Ha Noi va Ninh Binh, moi item gan region ro rang
function buildSearchIndex(zones, hanoiLocations) {
  const items = [];
  hanoiLocations.forEach((h) => {
    items.push({ name: h.name, note: h.note || "", region: "HANOI", hanoi: h });
  });
  zones.forEach((z) => {
    z.locations.forEach((loc) => {
      items.push({ name: loc.name, note: loc.note || "", region: "NINH_BINH", zone: z, loc });
    });
  });
  return items;
}

function matchLocation(query, items) {
  const q = normalize(query);
  if (!q) return [];
  const candidates = [];

  for (const item of items) {
    const name = normalize(item.name);
    const note = normalize(item.note || "");
    let score = 0;
    let tier = null;

    if (name === q) {
      score = 100; tier = "very_high";
    } else if (name.includes(q) || q.includes(name)) {
      score = 80; tier = "high";
    } else if (note.includes(q)) {
      score = 55; tier = "medium";
    } else {
      const qWords = q.split(" ").filter((w) => w.length > 1);
      const hit = qWords.filter((w) => name.includes(w) || note.includes(w)).length;
      if (hit > 0 && qWords.length > 0) {
        score = 20 + (hit / qWords.length) * 25;
        tier = score >= 40 ? "medium" : "low";
      }
    }

    if (tier) candidates.push({ item, score, tier });
  }

  return candidates.sort((a, b) => b.score - a.score).slice(0, 5);
}

const TIER_LABEL = { very_high: "Rất cao", high: "Cao", medium: "Trung bình", low: "Thấp" };

function bookingDeadline(departureTime, advanceMinutes) {
  if (!departureTime) return null;
  const [h, m] = departureTime.split(":").map(Number);
  const total = h * 60 + m - advanceMinutes;
  const wrapped = ((total % 1440) + 1440) % 1440;
  const hh = String(Math.floor(wrapped / 60)).padStart(2, "0");
  const mm = String(wrapped % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

function canStillBook(departureTime, advanceMinutes) {
  if (!departureTime) return null;
  const now = new Date();
  const [h, m] = departureTime.split(":").map(Number);
  const deadline = new Date();
  deadline.setHours(h, m - advanceMinutes, 0, 0);
  return now.getTime() <= deadline.getTime();
}

function formatVnd(amount) {
  return amount.toLocaleString("vi-VN") + " VNĐ";
}

// Tinh phu thu ap dung cho mot dia diem Ha Noi, xet theo huyen cua zone Ninh Binh phia ben kia
function applicableSurcharge(hanoiLoc, ninhBinhZone) {
  if (!hanoiLoc || !hanoiLoc.surcharge) return 0;
  if (hanoiLoc.surchargeScope === "all") return hanoiLoc.surcharge;
  if (hanoiLoc.surchargeScope === "nho_quan_gia_vien") {
    if (ninhBinhZone && (ninhBinhZone.district === "Nho Quan" || ninhBinhZone.district === "Gia Viễn")) {
      return hanoiLoc.surcharge;
    }
    return 0;
  }
  return 0;
}

// ---------------------------------------------------------------------------
// GIAO DIEN
// ---------------------------------------------------------------------------

export default function App() {
  const [zones, setZones] = useState(ALL_ZONES);
  const [hanoiLocations, setHanoiLocations] = useState(HANOI_LOCATIONS);
  const [tab, setTab] = useState("search");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [time, setTime] = useState("07:00");
  const [advanceMinutes, setAdvanceMinutes] = useState(DEFAULT_ADVANCE_MINUTES);
  const [result, setResult] = useState(null);
  const [choices, setChoices] = useState(null); // { side: 'pickup'|'dropoff', candidates }
  const [locked, setLocked] = useState({ pickup: null, dropoff: null });

  const searchIndex = buildSearchIndex(zones, hanoiLocations);

  const resolveSide = (text, lockedItem) => {
    if (lockedItem) return { item: lockedItem, tier: "very_high", resolved: true };
    const candidates = matchLocation(text, searchIndex);
    if (candidates.length === 0) return { candidates: [], resolved: false, notFound: true };
    const best = candidates[0];
    if (best.tier === "very_high" || best.tier === "high") {
      return { item: best.item, tier: best.tier, resolved: true };
    }
    return { candidates, resolved: false };
  };

  const runSearch = () => {
    setResult(null);
    setChoices(null);
    if (!pickup.trim() || !dropoff.trim()) return;

    const pickupRes = resolveSide(pickup, locked.pickup);
    if (!pickupRes.resolved) {
      if (pickupRes.notFound) { setResult({ notFound: true, which: "điểm đón" }); return; }
      setChoices({ side: "pickup", candidates: pickupRes.candidates });
      return;
    }

    const dropoffRes = resolveSide(dropoff, locked.dropoff);
    if (!dropoffRes.resolved) {
      if (dropoffRes.notFound) { setResult({ notFound: true, which: "điểm trả" }); return; }
      setChoices({ side: "dropoff", candidates: dropoffRes.candidates });
      return;
    }

    finalizeResult(pickupRes, dropoffRes);
  };

  const finalizeResult = (pickupRes, dropoffRes) => {
    const pItem = pickupRes.item, dItem = dropoffRes.item;
    let direction, ninhBinhItem, hanoiItem, ninhBinhTier;

    if (pItem.region === "HANOI" && dItem.region === "NINH_BINH") {
      direction = "Hà Nội → Ninh Bình"; hanoiItem = pItem; ninhBinhItem = dItem; ninhBinhTier = dropoffRes.tier;
    } else if (pItem.region === "NINH_BINH" && dItem.region === "HANOI") {
      direction = "Ninh Bình → Hà Nội"; hanoiItem = dItem; ninhBinhItem = pItem; ninhBinhTier = pickupRes.tier;
    } else if (pItem.region === "NINH_BINH" && dItem.region === "NINH_BINH") {
      setResult({ sameRegionWarning: true, region: "NINH_BINH" });
      return;
    } else {
      setResult({ sameRegionWarning: true, region: "HANOI" });
      return;
    }

    const zone = ninhBinhItem.zone;
    const surcharge = applicableSurcharge(hanoiItem.hanoi, zone);
    const base = zone.fares[0]?.amount ?? null;
    const deadline = bookingDeadline(time, advanceMinutes);
    const bookable = canStillBook(time, advanceMinutes);

    setResult({
      direction,
      hanoiName: hanoiItem.name,
      ninhBinhName: ninhBinhItem.name,
      route: zone.route,
      zoneLabel: zone.label,
      fares: zone.fares,
      surcharge,
      total: base !== null ? base + surcharge : null,
      needsVerification: zone.fares.length === 0,
      confidence: TIER_LABEL[ninhBinhTier] || TIER_LABEL.very_high,
      restriction: ninhBinhItem.loc.restriction ? RESTRICTION_LABEL[ninhBinhItem.loc.restriction] : null,
      note: ninhBinhItem.loc.note,
      deadline, bookable,
    });
    setChoices(null);
  };

  const chooseCandidate = (candidate) => {
    const item = candidate.item;
    if (choices.side === "pickup") {
      const newLocked = { ...locked, pickup: item };
      setLocked(newLocked);
      const dropoffRes = resolveSide(dropoff, locked.dropoff);
      if (!dropoffRes.resolved) {
        if (dropoffRes.notFound) { setResult({ notFound: true, which: "điểm trả" }); setChoices(null); return; }
        setChoices({ side: "dropoff", candidates: dropoffRes.candidates });
        return;
      }
      finalizeResult({ item, tier: candidate.tier }, dropoffRes);
    } else {
      const newLocked = { ...locked, dropoff: item };
      setLocked(newLocked);
      const pickupRes = resolveSide(pickup, locked.pickup);
      finalizeResult(pickupRes, { item, tier: candidate.tier });
    }
  };

  return (
    <div style={{ fontFamily: "var(--font-sans)", maxWidth: 720, margin: "0 auto", padding: "1rem 0" }}>
      <header style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <MapPin size={22} style={{ color: "var(--text-accent)" }} />
          Tra giá vé xe - Hà Nội ↔ Ninh Bình
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>
          Giá vé lấy từ bảng giá gốc theo tuyến Hà Nội ↔ Ninh Bình. Google Maps chưa được kết nối trong bản này.
        </p>
      </header>

      <nav style={{ display: "flex", gap: 8, marginBottom: "1.5rem", borderBottom: "1px solid var(--border)" }}>
        <TabButton active={tab === "search"} onClick={() => setTab("search")} icon={<Search size={16} />} label="Tra giá" />
        <TabButton active={tab === "admin"} onClick={() => setTab("admin")} icon={<Settings size={16} />} label="Quản trị dữ liệu" />
      </nav>

      {tab === "search" && (
        <SearchPanel
          pickup={pickup} setPickup={(v) => { setPickup(v); setLocked((l) => ({ ...l, pickup: null })); }}
          dropoff={dropoff} setDropoff={(v) => { setDropoff(v); setLocked((l) => ({ ...l, dropoff: null })); }}
          time={time} setTime={setTime}
          onSearch={runSearch}
          result={result}
          choices={choices}
          onChoose={chooseCandidate}
        />
      )}

      {tab === "admin" && (
        <AdminPanel
          zones={zones} setZones={setZones}
          hanoiLocations={hanoiLocations} setHanoiLocations={setHanoiLocations}
          advanceMinutes={advanceMinutes} setAdvanceMinutes={setAdvanceMinutes}
        />
      )}
    </div>
  );
}

function TabButton({ active, onClick, icon, label }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 6, padding: "10px 14px", border: "none",
      background: "none", cursor: "pointer", fontSize: 14, fontWeight: active ? 500 : 400,
      color: active ? "var(--text-accent)" : "var(--text-secondary)",
      borderBottom: active ? "2px solid var(--text-accent)" : "2px solid transparent",
    }}>
      {icon} {label}
    </button>
  );
}

function SearchPanel({ pickup, setPickup, dropoff, setDropoff, time, setTime, onSearch, result, choices, onChoose }) {
  return (
    <div>
      <div style={{ display: "grid", gap: 12, marginBottom: 16 }}>
        <Field label="Nhập điểm đón">
          <input value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder="Vd: Chung cư N9 Khu Đô Thị Đồng Tàu, hoặc Yên Trị..." style={inputStyle} />
        </Field>
        <Field label="Nhập điểm trả">
          <input value={dropoff} onChange={(e) => setDropoff(e.target.value)} placeholder="Vd: Yên Trị, hoặc 55 Nguyễn Hoàng..." style={inputStyle} />
        </Field>
        <Field label="Giờ khởi hành">
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} style={inputStyle} />
        </Field>
        <button onClick={onSearch} style={buttonStyle}><Search size={16} /> Tra giá</button>
      </div>

      {choices && choices.candidates.length > 0 && (
        <div style={cardStyle}>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 10 }}>
            <AlertCircle size={18} style={{ color: "var(--text-warning)", flexShrink: 0, marginTop: 2 }} />
            <p style={{ margin: 0, fontSize: 14 }}>
              Không xác định chắc chắn {choices.side === "pickup" ? "điểm đón" : "điểm trả"}. Vui lòng chọn khu vực gần nhất:
            </p>
          </div>
          <div style={{ display: "grid", gap: 8 }}>
            {choices.candidates.map((c, i) => (
              <button key={i} onClick={() => onChoose(c)} style={choiceStyle}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{c.item.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
                    {c.item.region === "HANOI" ? "Hà Nội" : c.item.zone.route} · độ tin cậy: {TIER_LABEL[c.tier]}
                  </div>
                </div>
                <ChevronRight size={16} style={{ color: "var(--text-muted)" }} />
              </button>
            ))}
          </div>
        </div>
      )}

      {result && result.notFound && (
        <div style={cardStyle}>
          <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
            Không tìm thấy {result.which} phù hợp trong dữ liệu. Hãy thử tên khác, hoặc thêm điểm mới ở mục Quản trị dữ liệu.
          </p>
        </div>
      )}

      {result && result.sameRegionWarning && (
        <div style={cardStyle}>
          <div style={{ display: "flex", gap: 8, color: "var(--text-warning)" }}>
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ margin: 0, fontSize: 14 }}>
              {result.region === "NINH_BINH"
                ? "Cả điểm đón và điểm trả đều thuộc Ninh Bình. Bảng giá hiện có là cho tuyến Hà Nội ↔ Ninh Bình — chưa có giá cho di chuyển nội bộ trong Ninh Bình."
                : "Cả điểm đón và điểm trả đều thuộc Hà Nội. Vui lòng nhập một điểm ở Ninh Bình."}
            </p>
          </div>
        </div>
      )}

      {result && result.direction && (
        <div style={cardStyle}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, fontWeight: 500, fontSize: 15 }}>
            {result.direction.split(" → ")[0]} <ArrowRight size={16} /> {result.direction.split(" → ")[1]}
          </div>
          {result.needsVerification && (
            <div style={{ display: "flex", gap: 8, marginBottom: 12, color: "var(--text-warning)", fontSize: 13 }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              Khu vực này chưa có mức giá xác nhận trong tài liệu gốc.
            </div>
          )}
          <ResultRow label="Điểm đón" value={result.direction.startsWith("Hà Nội") ? result.hanoiName : result.ninhBinhName} />
          <ResultRow label="Điểm trả" value={result.direction.startsWith("Hà Nội") ? result.ninhBinhName : result.hanoiName} />
          <ResultRow label="Tuyến" value={result.route} />
          <ResultRow label="Khu vực giá" value={result.zoneLabel} small />
          <ResultRow label="Giá cơ bản" value={result.fares.length ? result.fares.map((f) => formatVnd(f.amount)).join(" / ") : "NEEDS_VERIFICATION"} />
          <ResultRow label="Phụ thu" value={result.surcharge ? formatVnd(result.surcharge) : "Không có"} />
          <ResultRow label="Tổng giá vé" value={result.total !== null ? formatVnd(result.total) : "NEEDS_VERIFICATION"} strong />
          <ResultRow label="Giờ khởi hành" value={time} />
          <ResultRow label="Hạn đặt vé" value={result.deadline} warn={result.bookable === false} />
          {result.bookable === false && <p style={{ fontSize: 13, color: "var(--text-danger)", margin: "0 0 8px" }}>Đã quá hạn đặt vé cho chuyến này.</p>}
          <ResultRow label="Độ tin cậy" value={result.confidence} />
          {result.restriction && <ResultRow label="Ghi chú đón trả" value={result.restriction} small />}
          {result.note && <ResultRow label="Chi tiết gốc" value={result.note} small />}
        </div>
      )}
    </div>
  );
}

function ResultRow({ label, value, strong, small, warn }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "6px 0", borderBottom: "1px solid var(--border)" }}>
      <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{label}</span>
      <span style={{
        fontSize: strong ? 16 : small ? 12 : 14, fontWeight: strong ? 500 : 400,
        color: warn ? "var(--text-danger)" : "var(--text-primary)", textAlign: "right", maxWidth: "65%",
      }}>{value}</span>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: "grid", gap: 4 }}>
      <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{label}</span>
      {children}
    </label>
  );
}

function AdminPanel({ zones, setZones, hanoiLocations, setHanoiLocations, advanceMinutes, setAdvanceMinutes }) {
  const [newLocZone, setNewLocZone] = useState(zones[1]?.id || "");
  const [newLocName, setNewLocName] = useState("");
  const [newLocNote, setNewLocNote] = useState("");
  const [newHanoiName, setNewHanoiName] = useState("");
  const [newHanoiSurcharge, setNewHanoiSurcharge] = useState(0);
  const [newHanoiScope, setNewHanoiScope] = useState("");

  const addLocation = () => {
    if (!newLocName.trim() || !newLocZone) return;
    setZones((zs) => zs.map((z) => z.id === newLocZone
      ? { ...z, locations: [...z.locations, { name: newLocName.trim(), note: newLocNote.trim() || undefined }] }
      : z));
    setNewLocName(""); setNewLocNote("");
  };
  const removeLocation = (zoneId, idx) => {
    setZones((zs) => zs.map((z) => z.id === zoneId ? { ...z, locations: z.locations.filter((_, i) => i !== idx) } : z));
  };

  const addHanoiLocation = () => {
    if (!newHanoiName.trim()) return;
    setHanoiLocations((hs) => [...hs, {
      name: newHanoiName.trim(), type: "Điểm đón/trả",
      surcharge: Number(newHanoiSurcharge) || 0,
      surchargeScope: newHanoiSurcharge > 0 ? (newHanoiScope || "all") : null,
    }]);
    setNewHanoiName(""); setNewHanoiSurcharge(0); setNewHanoiScope("");
  };
  const removeHanoiLocation = (idx) => setHanoiLocations((hs) => hs.filter((_, i) => i !== idx));

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div style={cardStyle}>
        <h3 style={{ marginTop: 0, fontSize: 16 }}>Quy tắc đặt vé</h3>
        <Field label="Số phút phải đặt trước giờ khởi hành (advance_minutes)">
          <input type="number" min={0} value={advanceMinutes} onChange={(e) => setAdvanceMinutes(Number(e.target.value) || 0)} style={{ ...inputStyle, maxWidth: 120 }} />
        </Field>
      </div>

      <div style={cardStyle}>
        <h3 style={{ marginTop: 0, fontSize: 16 }}>Điểm đón/trả tại Hà Nội ({hanoiLocations.length})</h3>
        <div style={{ display: "grid", gap: 4, marginBottom: 14 }}>
          {hanoiLocations.map((h, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, padding: "4px 0", borderBottom: "1px solid var(--border)" }}>
              <span>{h.name}{h.surcharge ? ` (+${formatVnd(h.surcharge)}${h.surchargeScope === "nho_quan_gia_vien" ? " nếu tuyến Nho Quan/Gia Viễn" : ""})` : ""}</span>
              <button onClick={() => removeHanoiLocation(i)} style={iconButtonStyle} aria-label="Xóa"><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          <Field label="Tên điểm Hà Nội mới">
            <input value={newHanoiName} onChange={(e) => setNewHanoiName(e.target.value)} style={inputStyle} />
          </Field>
          <Field label="Phụ thu (VNĐ, để 0 nếu không có)">
            <input type="number" value={newHanoiSurcharge} onChange={(e) => setNewHanoiSurcharge(e.target.value)} style={{ ...inputStyle, maxWidth: 160 }} />
          </Field>
          <Field label="Phạm vi phụ thu">
            <select value={newHanoiScope} onChange={(e) => setNewHanoiScope(e.target.value)} style={inputStyle}>
              <option value="all">Mọi tuyến</option>
              <option value="nho_quan_gia_vien">Chỉ tuyến Nho Quan / Gia Viễn</option>
            </select>
          </Field>
          <button onClick={addHanoiLocation} style={buttonStyle}><Plus size={16} /> Thêm điểm Hà Nội</button>
        </div>
      </div>

      <div style={cardStyle}>
        <h3 style={{ marginTop: 0, fontSize: 16 }}>Thêm điểm đón/trả Ninh Bình mới</h3>
        <div style={{ display: "grid", gap: 10 }}>
          <Field label="Thuộc khu vực giá">
            <select value={newLocZone} onChange={(e) => setNewLocZone(e.target.value)} style={inputStyle}>
              {zones.map((z) => <option key={z.id} value={z.id}>{z.route}</option>)}
            </select>
          </Field>
          <Field label="Tên điểm">
            <input value={newLocName} onChange={(e) => setNewLocName(e.target.value)} style={inputStyle} />
          </Field>
          <Field label="Ghi chú đón trả (tùy chọn)">
            <input value={newLocNote} onChange={(e) => setNewLocNote(e.target.value)} style={inputStyle} />
          </Field>
          <button onClick={addLocation} style={buttonStyle}><Plus size={16} /> Thêm điểm</button>
        </div>
      </div>

      <div style={cardStyle}>
        <h3 style={{ marginTop: 0, fontSize: 16 }}>Danh sách khu vực giá Ninh Bình ({zones.length})</h3>
        <div style={{ display: "grid", gap: 14, maxHeight: 420, overflowY: "auto" }}>
          {zones.map((z) => (
            <div key={z.id} style={{ borderTop: "1px solid var(--border)", paddingTop: 10 }}>
              <div style={{ fontWeight: 500, fontSize: 14 }}>{z.route}{z.district ? ` (${z.district})` : ""}</div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 6 }}>
                {z.fares.length ? z.fares.map((f) => formatVnd(f.amount)).join(" / ") : "NEEDS_VERIFICATION"} · {z.locations.length} điểm
              </div>
              <div style={{ display: "grid", gap: 4 }}>
                {z.locations.map((loc, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}>
                    <span style={{ color: "var(--text-secondary)" }}>{loc.name}</span>
                    <button onClick={() => removeLocation(z.id, i)} style={iconButtonStyle} aria-label="Xóa"><Trash2 size={14} /></button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "8px 10px", border: "1px solid var(--border-strong)", borderRadius: "var(--radius)",
  fontSize: 14, background: "var(--surface-2)", color: "var(--text-primary)", width: "100%",
};
const buttonStyle = {
  display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px",
  border: "none", borderRadius: "var(--radius)", background: "var(--text-accent)", color: "var(--surface-2)",
  fontSize: 14, fontWeight: 500, cursor: "pointer",
};
const cardStyle = { border: "1px solid var(--border)", borderRadius: 12, padding: 16, background: "var(--surface-1)", marginBottom: 12 };
const choiceStyle = {
  display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px",
  border: "1px solid var(--border)", borderRadius: "var(--radius)", background: "var(--surface-2)",
  cursor: "pointer", textAlign: "left", width: "100%",
};
const iconButtonStyle = { border: "none", background: "none", cursor: "pointer", color: "var(--text-muted)", padding: 2 };
