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
  {
    id: "gold",
    name: "Dr. NANE GOLD ReSURE – Dinh dưỡng cân đối",
    price: 460000,
    weight: "800g",
    image: "/images/gold.jpg",
    description:
      "Sản phẩm dinh dưỡng bổ sung với công thức kết hợp protein thực vật, HMO, Colostrum, vitamin và khoáng chất, hỗ trợ bổ sung dinh dưỡng và sức khỏe tổng thể.",
    ingredients: [
      "Protein từ đậu nành",
      "Lysine",
      "Chất xơ hòa tan Inulin",
      "IgG",
      "2'-FL HMO",
      "Colostrum",
      "Khoáng chất",
      "12 loại vitamin"
    ]
  },

  {
    id: "sua-hat",
    name: "Sữa Hạt Dr. NANE Organic NattoKinase",
    price: 0, // Cập nhật giá bán
    weight: "800g",
    image: "/images/sua-hat.jpg",
    description:
      "Sữa hạt dinh dưỡng với công thức kết hợp đạm thực vật, các loại hạt, NattoKinase và dưỡng chất bổ sung, hướng đến chế độ dinh dưỡng cân đối.",
    ingredients: [
      "NattoKinase 2.000 FU",
      "Glucosamine",
      "Canxi (Ca)",
      "Vitamin K2",
      "Vitamin D3",
      "Palatinose",
      "MUFA",
      "PUFA",
      "100% đạm thực vật",
      "FOS",
      "Curcumin",
      "Hạnh nhân",
      "Óc chó",
      "Mix Nuts"
    ]
  }
];
];
export const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";
