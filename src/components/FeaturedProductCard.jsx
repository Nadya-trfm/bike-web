import bike from "../../media/svg_1769504811627.svg";

export function FeaturedProductCard() {
  return (
    <article className="featured-card">
      <img src={bike} alt="Motiko" />
      <div>
        <span className="chip">Новый</span>
        <h3>Motiko</h3>
        <p>Батарея 30Ah, мотор 800w, гидравлика</p>
      </div>
    </article>
  );
}
