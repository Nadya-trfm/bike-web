import { buyoutProducts } from "../data/siteData";
import { ProductCard } from "./ProductCard";

export function BuyoutSection() {
  return (
    <section id="buyout" className="section block">
      <h2>Аренда с выкупом</h2>
      <div className="grid">
        {buyoutProducts.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
