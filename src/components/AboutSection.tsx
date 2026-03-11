import { motion } from "framer-motion";
import { Check, Building2, Award, Target, Package } from "lucide-react";

const offerings = [
  "parapety zewnętrzne aluminiowe systemów Aluron",
  "sprzedaż parapetów w różnych kolorach i wymiarach",
  "fachowe doradztwo przy wyborze produktu",
];

const values = [
  {
    icon: Award,
    title: "Jakość",
    description: "Stawiamy na najwyższą jakość wykonania i materiałów",
  },
  {
    icon: Target,
    title: "Estetyka",
    description: "Nowoczesne rozwiązania dopasowane do każdego stylu",
  },
  {
    icon: Building2,
    title: "Doświadczenie",
    description: "Profesjonalne doradztwo oparte na wieloletnim doświadczeniu",
  },
];

export function AboutSection() {
  return (
    <section
      id="o-firmie"
      className="py-24 bg-gradient-to-b from-white via-slate-50/30 to-white"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            id="about-title"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4"
          >
            O firmie
          </h2>
          <div className="w-24 h-1 bg-[#1e3a5f] mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg border border-slate-100">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    <span className="text-[#1e3a5f]">ON-TECH</span> — Twój
                    partner w parapetach aluminiowych
                  </h3>
                  <p className="text-lg leading-relaxed text-slate-700">
                    Firma specjalizująca się w sprzedaży zewnętrznych parapetów
                    aluminiowych renomowanej marki Aluron. Oferujemy nowoczesne
                    i trwałe rozwiązania, które doskonale sprawdzają się zarówno
                    w domach jednorodzinnych, jak i w budynkach wielorodzinnych
                    czy obiektach firmowych.
                  </p>
                </div>

                <p className="text-lg leading-relaxed text-slate-700">
                  Stawiamy na jakość, estetykę oraz profesjonalne doradztwo.
                  Dzięki doświadczeniu pomagamy dobrać odpowiedni parapet
                  aluminiowy dopasowany do stylu budynku oraz oczekiwań klienta.
                </p>

                <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-[#1e3a5f]">
                  <p className="text-lg leading-relaxed text-slate-800 font-medium">
                    Naszym celem jest dostarczanie produktów, które łączą
                    trwałość, nowoczesny wygląd i odporność na warunki
                    atmosferyczne.
                  </p>
                </div>
              </div>
            </div>

            {/* Offerings Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-[#1e3a5f] to-slate-800 rounded-2xl p-8 md:p-10 shadow-xl text-white"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white/20 rounded-xl p-3">
                  <Package className="w-6 h-6" aria-hidden />
                </div>
                <h3 className="text-2xl font-bold">W naszej ofercie znajdziesz:</h3>
              </div>
              <ul className="space-y-4">
                {offerings.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="shrink-0 mt-1">
                      <div className="bg-white/20 group-hover:bg-white/30 rounded-lg p-1.5 transition-colors">
                        <Check className="w-5 h-5" aria-hidden />
                      </div>
                    </div>
                    <span className="text-lg leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Values Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="space-y-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md border border-slate-100 hover:shadow-lg hover:border-slate-200 transition-all duration-300 group"
              >
                <div className="mb-4 inline-flex rounded-xl bg-slate-100 p-3 group-hover:bg-[#1e3a5f] group-hover:text-white transition-colors duration-300">
                  <value.icon className="w-6 h-6" aria-hidden />
                </div>
                <h4 className="text-lg font-semibold text-slate-900 mb-2">
                  {value.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
