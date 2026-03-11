import { motion } from "framer-motion";
import { MessageCircle, FileSearch, Wrench } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Kontakt i konsultacja",
    description:
      "Skontaktuj się z nami — telefonicznie lub przez formularz. Odpowiemy na pytania i ustalimy szczegóły.",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Dobór rozwiązania i wycena",
    description:
      "Przygotujemy ofertę dopasowaną do Twojego projektu. Wyceniamy na podstawie wymiarów i preferencji.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Realizacja i montaż",
    description:
      "Produkcja w ustalonym terminie. Możliwa dostawa lub montaż przez nasz zespół.",
  },
];

export function ProcessSection() {
  return (
    <section
      className="py-24 bg-slate-50"
      aria-labelledby="process-title"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            id="process-title"
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
          >
            Proces współpracy
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Od pierwszego kontaktu do montażu — prosto i przejrzyście
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center"
            >
              <div className="flex flex-col items-center">
                <span
                  className="text-6xl font-bold text-slate-200 mb-2"
                  aria-hidden
                >
                  {step.number}
                </span>
                <div className="w-14 h-14 rounded-2xl bg-[#1e3a5f] flex items-center justify-center mb-4">
                  <step.icon className="w-7 h-7 text-white" aria-hidden />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
