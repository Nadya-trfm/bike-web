import { accessoryItems } from "../data/siteData";

export function AccessoriesSection() {
  return (
    <section className="section block">
      <h2>Дополните велосипед аксессуарами</h2>
      <div className="accessories-list">
        {accessoryItems.map((item) => (
          <article key={item.name} className="accessory-card">
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
