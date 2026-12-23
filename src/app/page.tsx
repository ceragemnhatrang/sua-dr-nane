import Shop from "@/components/Shop";
import { products, shop } from "@/data/products";
export default function Page() {
  const ld = [{ "@context": "https://schema.org", "@type": "Organization", name: shop.brand },
    ...products.map(p => ({ "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description,
      offers: { "@type": "Offer", price: p.price, priceCurrency: "VND" } }))];
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><Shop /></>;
}
