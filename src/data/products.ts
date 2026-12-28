export const shop = {
  brand: "CỬA HÀNG SỨC KHỎE VÀNG",
  hotline: "0769992333",
  address: "39 Nguyễn Hữu Huân, Nha Trang, Khánh Hòa",
  shippingFee: 30000, // phí giả định, sửa tại đây
};
export const products = [
  { id: "gold", name: "Dr. NANE GOLD – Xương & Khớp", price: 460000, weight: "800g", image: "/images/gold.jpg",
    description: "Sản phẩm dinh dưỡng dạng hộp 800g trong dòng Xương & Khớp.",
    ingredients: ["Collagen type II", "Glucosamine", "Vitamin C", "Vitamin D3", "HMO", "Colostrum"] },
  { id: "cena", name: "Dr.Cena – Dinh dưỡng hỗ trợ đường huyết", price: 670000, weight: "800g", image: "/images/cena.jpg",
    description: "Sản phẩm dinh dưỡng 800g, công thức có đạm đậu nành và Palatinose.",
    ingredients: ["Nattokinase 2.000 FU", "MUFA", "PUFA", "CA", "Lysine", "Taurine", "Đạm đậu nành", "Palatinose", "HMO", "Colostrum", "FOS"] },
];
];
export const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";
