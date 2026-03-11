import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Czy parapety aluminiowe są odporne na warunki atmosferyczne?",
    answer:
      "Tak. Parapety aluminiowe są w pełni odporne na mróz, upał, wilgoć, UV oraz korozję. Aluminium pokryte powłoką malarską (np. w kolorach RAL) zachowuje estetykę i funkcjonalność przez dziesiątki lat, także przy zewnętrznym montażu.",
  },
  {
    question: "Jak dobrać parapet zewnętrzny?",
    answer:
      "Ważne są: wymiary (długość, głębokość, grubość), kolor (RAL dopasowany do elewacji), profil oraz sposób montażu. Zachęcamy do kontaktu — nasi specjaliści pomogą dobrać optymalne rozwiązanie do Twojego projektu.",
  },
  {
    question: "Czy wykonujecie indywidualne wyceny?",
    answer:
      "Tak. Przygotowujemy bezpłatne wyceny na podstawie wymiarów i preferencji. Wycena obejmuje materiał, obróbkę oraz opcjonalnie dostawę i montaż. Odpowiadamy zwykle w ciągu 24 godzin.",
  },
  {
    question: "W jakim czasie realizujecie zamówienia?",
    answer:
      "Standardowy termin realizacji to 2–4 tygodnie od potwierdzenia zamówienia. W przypadku pilnych zleceń możliwa jest szybsza realizacja — ustalana indywidualnie.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        type="button"
        onClick={onClick}
        className="w-full flex items-center justify-between py-5 text-left font-medium text-slate-900 hover:text-[#1e3a5f] transition-colors"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${question.slice(0, 20)}`}
        id={`faq-question-${question.slice(0, 20)}`}
      >
        {question}
        <ChevronDown
          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={`faq-answer-${question.slice(0, 20)}`}
            role="region"
            aria-labelledby={`faq-question-${question.slice(0, 20)}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-slate-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="py-24 bg-slate-50"
      aria-labelledby="faq-title"
    >
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            id="faq-title"
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
          >
            Najczęściej zadawane pytania
          </h2>
          <p className="text-slate-600">
            Odpowiedzi na typowe pytania o parapety aluminiowe
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
