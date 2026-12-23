"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { products, shop, vnd } from "@/data/products";

type W = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
function track(name: "ViewContent" | "AddToCart" | "InitiateCheckout" | "Purchase", value?: number) {
  const w = window as W, data = { currency: "VND", value };
  const ga = { ViewContent: "view_item", AddToCart: "add_to_cart", InitiateCheckout: "begin_checkout", Purchase: "purchase" };
  w.gtag?.("event", ga[name], data); w.fbq?.("track", name, data);
}

export default function Shop() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string }>();
  const lock = useRef(false), started = useRef(false), req = useRef({ key: "", id: "" });
  useEffect(() => { track("ViewContent"); }, []);

  const count = products.reduce((s, p) => s + (qty[p.id] || 0), 0);
  const subtotal = products.reduce((s, p) => s + p.price * (qty[p.id] || 0), 0);
  const ship = count ? shop.shippingFee : 0;
  const set = (id: string, n: number) => {
    if (n > (qty[id] || 0)) track("AddToCart", products.find(p => p.id === id)!.price);
    setQty({ ...qty, [id]: Math.min(99, Math.max(0, n)) });
  };
  const choose = (id: string) => { if (!qty[id]) set(id, 1); document.getElementById("dat-hang")?.scrollIntoView(); };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current || !count) return;
    const form = e.currentTarget;
    const body = { ...Object.fromEntries(new FormData(form)), items: qty, sourceUrl: location.href };
    const key = JSON.stringify(body);
    if (req.current.key !== key) req.current = { key, id: crypto.randomUUID() };
    lock.current = true; setBusy(true); setMsg(undefined);
    try {
      const r = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, requestId: req.current.id }), signal: AbortSignal.timeout(20000) });
      const d = await r.json();
      if (!r.ok || !d.ok) return setMsg({ ok: false, text: d.error || "Chưa gửi được đơn. Vui lòng thử lại." });
      track("Purchase", d.total);
      setMsg({ ok: true, text: `Đặt hàng thành công. Mã đơn: ${d.orderId}. Tổng thanh toán: ${vnd(d.total)}.` });
      setQty({}); form.reset(); req.current = { key: "", id: "" };
    } catch {
      setMsg({ ok: false, text: "Chưa xác nhận được đơn do lỗi kết nối. Giỏ hàng vẫn còn, bạn hãy bấm đặt lại." });
    } finally { lock.current = false; setBusy(false); }
  }

  return (<>
    <header className="sticky top-0 z-20 bg-plum text-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <a href="#top" className="text-xl font-extrabold text-gold">{shop.brand}</a>
        <nav className="hidden gap-5 md:flex"><a href="#top">Trang chủ</a><a href="#san-pham">Sản phẩm</a><a href="#thanh-phan">Thành phần</a><a href="#dat-hang">Đặt hàng</a></nav>
        <span className="hidden text-sm lg:block">Hotline: {shop.hotline}</span>
        <a href="#dat-hang" className="btn !py-2">Mua ngay</a>
      </div>
    </header>

    <main id="top">
      <section className="bg-plum text-cream">
        <div className="wrap grid items-center gap-8 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">BỘ ĐÔI DINH DƯỠNG CHĂM SÓC SỨC KHỎE</h1>
            <p className="mt-4 text-lg">Giải pháp bổ sung dinh dưỡng cho xương khớp và chăm sóc sức khỏe toàn diện.</p>
            <p className="mt-4 text-2xl font-extrabold text-gold">{products.map(p => vnd(p.price)).join(" và ")}</p>
            <div className="mt-6 flex flex-wrap gap-3"><a className="btn" href="#dat-hang">Đặt hàng</a><a className="btn !bg-cream" href="#san-pham">Xem sản phẩm</a></div>
          </div>
          <div className="flex">{products.map(p => <img key={p.id} src={p.image} alt={`Hộp ${p.name} ${p.weight}`} width={400} height={480} fetchPriority="high" className="h-auto w-1/2" />)}</div>
        </div>
      </section>

      <section id="san-pham" className="wrap grid gap-10 md:grid-cols-2">
        {products.map(p => <article key={p.id} className="flex flex-col">
          <img src={p.image} alt={p.name} width={400} height={480} loading="lazy" className="mx-auto h-80 w-auto" />
          <h2 className="mt-4 text-2xl font-extrabold text-plum">{p.name}</h2>
          <p className="mt-2 grow">{p.description}</p>
          <p className="my-3 text-2xl font-extrabold">{vnd(p.price)} <span className="text-base font-normal">/ {p.weight}</span></p>
          <button className="btn" onClick={() => choose(p.id)}>Chọn mua</button>
        </article>)}
      </section>

      <section id="thanh-phan" className="bg-white"><div className="wrap">
        <h2 className="text-3xl font-extrabold text-plum">Thành phần nổi bật theo nhãn</h2>
        {products.map(p => <div key={p.id} className="mt-8"><h3 className="font-semibold">{p.name}</h3>
          <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">{p.ingredients.map(i =>
            <li key={i} className="flex items-center gap-2 border-b border-gold/40 py-2"><span aria-hidden className="text-gold">✦</span>{i}</li>)}</ul></div>)}
      </div></section>

      <section className="wrap">
        <h2 className="text-3xl font-extrabold text-plum">Đặt hàng trong 3 bước</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-lg"><li>Chọn sản phẩm.</li><li>Nhập số lượng và thông tin nhận hàng.</li><li>Xác nhận đặt hàng.</li></ol>
      </section>

      <section id="dat-hang" className="wrap">
        <form onSubmit={submit} onFocus={() => { if (!started.current) { started.current = true; track("InitiateCheckout", subtotal); } }} className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-extrabold text-plum">Giỏ hàng</h2>
            {products.map(p => { const n = qty[p.id] || 0; return <div key={p.id} className="mb-3 rounded-xl border border-gold/50 bg-white p-4">
              <label className="flex gap-3 font-semibold"><input type="checkbox" className="size-5 accent-plum" checked={n > 0} onChange={e => set(p.id, e.target.checked ? 1 : 0)} />{p.name}</label>
              <div className="mt-3 flex items-center gap-3"><span className="grow">{vnd(p.price)}</span>
                <button type="button" aria-label={`Giảm ${p.name}`} className="size-11 rounded-full border" onClick={() => set(p.id, n - 1)} disabled={!n}>−</button>
                <output className="w-6 text-center">{n}</output>
                <button type="button" aria-label={`Tăng ${p.name}`} className="size-11 rounded-full border" onClick={() => set(p.id, n + 1)}>+</button>
              </div>
              <p className="mt-2 text-right">Thành tiền: <b>{vnd(n * p.price)}</b></p>
            </div>; })}
            <dl className="mt-4 grid grid-cols-2 gap-1 [&_dd]:text-right">
              <dt>Tổng số lượng</dt><dd>{count}</dd><dt>Tiền hàng</dt><dd>{vnd(subtotal)}</dd><dt>Phí vận chuyển</dt><dd>{vnd(ship)}</dd>
              <dt className="text-xl font-extrabold">Tổng thanh toán</dt><dd className="text-xl font-extrabold">{vnd(subtotal + ship)}</dd>
            </dl>
          </div>
          <div className="space-y-3">
            <label className="block">Họ và tên *<input className="field" name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
            <label className="block">Số điện thoại *<input className="field" name="phone" type="tel" required pattern="(0|\+84)[0-9]{9}" title="Ví dụ: 0901234567" autoComplete="tel" /></label>
            <label className="block">Địa chỉ nhận hàng *<textarea className="field" name="address" required minLength={8} maxLength={250} autoComplete="street-address" /></label>
            <label className="block">Ghi chú<textarea className="field" name="note" maxLength={500} /></label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
            <button className="btn w-full" disabled={busy || !count}>{busy ? "Đang gửi đơn…" : "XÁC NHẬN ĐẶT HÀNG"}</button>
            {!count && <p className="text-sm">Hãy chọn ít nhất một sản phẩm.</p>}
            {msg && <p role="status" className={`rounded-lg p-3 ${msg.ok ? "bg-green-100" : "bg-red-100"}`}>{msg.text}</p>}
          </div>
        </form>
      </section>
    </main>

    <footer className="bg-plum text-cream"><div className="wrap space-y-2 text-sm">
      <p className="text-xl font-extrabold text-gold">{shop.brand}</p>
      <p>Hotline: {shop.hotline}. Địa chỉ: {shop.address}.</p>
      {["Chính sách giao hàng", "Chính sách đổi trả", "Chính sách bảo mật", "Thông tin pháp lý"].map(t => <details key={t}><summary>{t}</summary><p className="py-2">Nội dung đang được cập nhật.</p></details>)}
      <p>Lưu ý: Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh. Đọc kỹ nhãn trước khi dùng.</p>
    </div></footer>

    <a href="#dat-hang" className="btn fixed inset-x-3 bottom-3 z-30 shadow-lg md:hidden">Đặt hàng{count ? `: ${vnd(subtotal + ship)}` : " ngay"}</a>
  </>);
}
