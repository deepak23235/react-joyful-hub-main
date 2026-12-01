import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS, type FaqItem } from "@/data/faqs";

interface FaqSectionProps {
  items?: FaqItem[];
  title?: string;
  description?: string;
}

const FaqColumn = ({ items }: { items: FaqItem[] }) => (
  <Accordion type="multiple" className="w-full">
    {items.map((faq, index) => {
      const value = `faq-${index}-${faq.question.slice(0, 24).replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
      return (
        <AccordionItem id={value} key={faq.question} value={value} className="scroll-mt-28">
          <AccordionTrigger className="text-left text-base leading-snug">
            <h3 className="text-base font-semibold leading-snug">{faq.question}</h3>
          </AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      );
    })}
  </Accordion>
);

const FaqSection = ({
  items = FAQS,
  title = "Frequently Asked Questions",
  description = "Concise answers about browsing, contact, privacy, safety, and listing updates.",
}: FaqSectionProps) => {
  const midpoint = Math.ceil(items.length / 2);

  return (
    <section id="faqs" className="section-padding border-t bg-muted/30" aria-labelledby="faq-heading">
      <div className="container">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">Helpful answers</p>
          <h2 id="faq-heading" className="text-3xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-3 text-muted-foreground">{description}</p>
        </div>
        <div className="grid gap-x-10 lg:grid-cols-2">
          <FaqColumn items={items.slice(0, midpoint)} />
          <FaqColumn items={items.slice(midpoint)} />
        </div>
      </div>
    </section>
  );
};

export default FaqSection;

