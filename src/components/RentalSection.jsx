import { rentalProducts } from "../data/siteData";
import { ProductCard } from "./ProductCard";

export function RentalSection() {
  return (
    <section className="section block">
      <h2>Аренда велосипедов</h2>
      <div className="grid">
        {rentalProducts.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
