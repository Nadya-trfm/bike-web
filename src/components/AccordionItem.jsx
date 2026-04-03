import { useState } from "react";

export function AccordionItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="faq-item">
      <button className="faq-question" onClick={() => setOpen((v) => !v)}>
        <span>{item.question}</span>
        <span>{open ? "−" : "+"}</span>
      </button>
      {open && <p className="faq-answer">{item.answer}</p>}
    </article>
  );
}
