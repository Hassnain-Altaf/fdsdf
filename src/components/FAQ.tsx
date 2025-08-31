
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  faqs: FAQItem[];
  title?: string;
  subtitle?: string;
}

const FAQ = ({ faqs, title = "Frequently Asked Questions", subtitle }: FAQProps) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-10" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-codex-navy">{title}</h2>
        {subtitle && (
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="border-b border-gray-200"
          >
            <AccordionTrigger className="text-left font-medium text-codex-navy hover:text-codex-teal py-5">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-gray-700 pb-6">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default FAQ;
