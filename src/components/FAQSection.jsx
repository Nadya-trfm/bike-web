import { faqItems } from "../data/siteData";
import { AccordionItem } from "./AccordionItem";

export function FAQSection() {
  return (
    <section id="faq" className="section block">
      <h2>Вы спрашивали — мы отвечаем</h2>
      <div className="faq-list">
        {faqItems.map((item) => (
          <AccordionItem key={item.question} item={item} />
        ))}
      </div>
    </section>
  );
}
