import { products, shop } from "@/data/products";
const hits = new Map<string, number[]>();
const fail = (error: string, status = 400) => Response.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "?";
  const recent = (hits.get(ip) || []).filter(t => Date.now() - t < 600_000);
  if (recent.length >= 8) return fail("Bạn gửi quá nhiều lần. Vui lòng thử lại sau 10 phút.", 429);
  hits.set(ip, [...recent, Date.now()]);

  const b = await req.json().catch(() => null);
  if (!b || b.website) return fail("Dữ liệu không hợp lệ.");
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = str(b.name, 80), phone = str(b.phone, 15), address = str(b.address, 250);
  if (name.length < 2 || !/^(0|\+84)\d{9}$/.test(phone) || address.length < 8) return fail("Kiểm tra lại họ tên, số điện thoại và địa chỉ.");
  if (!/^[0-9a-f-]{36}$/.test(str(b.requestId, 40))) return fail("Dữ liệu không hợp lệ.");

  // Giá luôn được tính lại ở máy chủ
  const lines = products.map(p => ({ p, n: Number(b.items?.[p.id] ?? 0) }));
  if (lines.some(l => !Number.isInteger(l.n) || l.n < 0 || l.n > 99)) return fail("Số lượng không hợp lệ.");
  const picked = lines.filter(l => l.n);
  if (!picked.length) return fail("Hãy chọn ít nhất một sản phẩm.");
  const subtotal = picked.reduce((s, l) => s + l.n * l.p.price, 0);
  const total = subtotal + shop.shippingFee;
  const url = process.env.ORDER_API_URL, secret = process.env.ORDER_API_SECRET;
  if (!url || !secret) return fail("Hệ thống đặt hàng chưa được cấu hình.", 503);

  const order = {
    orderId: "DN-" + b.requestId.replace(/-/g, "").slice(0, 12).toUpperCase(),
    name, phone, address, note: str(b.note, 500), sourceUrl: str(b.sourceUrl, 300),
    details: picked.map(l => `${l.p.name} x${l.n} (${l.p.price})`).join("; "),
    quantity: picked.reduce((s, l) => s + l.n, 0), subtotal, shippingFee: shop.shippingFee, total,
  };
  try {
    const r = await fetch(url, { method: "POST", body: JSON.stringify({ secret, order }), signal: AbortSignal.timeout(15000) });
    const d = await r.json();
    if (!d.ok) throw new Error(d.error);
    return Response.json({ ok: true, orderId: order.orderId, total });
  } catch (e) {
    console.error("order failed", e);
    return fail("Chưa ghi nhận được đơn. Vui lòng thử lại.", 502);
  }
}
