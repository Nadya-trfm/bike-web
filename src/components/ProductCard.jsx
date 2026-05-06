import bike from "../../media/svg_1769504811627.svg";


export function ProductCard({ item }) {
  return (
    <article className="product-card">
      <img src={item?.photo ? item.photo : bike} alt={item.title} />
      <span className="chip">{item.subtitle}</span>
      <h3>{item.title}</h3>
      <p>{item.battery}</p>
      <button className="primary small">{item.price}</button>
    </article>
  );
}
