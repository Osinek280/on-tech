import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ContactSection } from "../components/ContactSection";

const offerItems = [
  "parapety zewnętrzne aluminiowe systemów Aluron",
  "sprzedaż parapetów w różnych kolorach i wymiarach",
  "fachowe doradztwo przy wyborze produktu",
];

export function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        {/* Hero z tłem */}
        {/* <section className="relative min-h-[320px] md:min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/hero-bg.jpg"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0D4E9B]/75" />
          </div>
          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <motion.h1
              id="page-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              O firmie
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-lg md:text-xl text-white/95 max-w-2xl mx-auto"
            >
              ON-TECH — parapety aluminiowe Aluron. Jakość, trwałość i
              profesjonalne doradztwo.
            </motion.p>
          </div>
        </section> */}

        {/* Intro: tekst + zdjęcie */}
        <section
          className="py-16 md:py-24 bg-white"
          aria-labelledby="intro-heading"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="order-2 md:order-1"
              >
                <h2
                  id="intro-heading"
                  className="text-2xl md:text-3xl font-bold text-[#0D4E9B] mb-6"
                >
                  Kim jesteśmy
                </h2>
                <p className="text-slate-700 text-lg leading-relaxed mb-6">
                  <strong className="text-[#0D4E9B]">ON-TECH</strong> to firma
                  specjalizująca się w sprzedaży zewnętrznych parapetów
                  aluminiowych renomowanej marki Aluron. Oferujemy nowoczesne i
                  trwałe rozwiązania, które doskonale sprawdzają się zarówno w
                  domach jednorodzinnych, jak i w budynkach wielorodzinnych czy
                  obiektach firmowych.
                </p>
                <p className="text-slate-700 text-lg leading-relaxed">
                  Stawiamy na jakość, estetykę oraz profesjonalne doradztwo.
                  Dzięki doświadczeniu pomagamy dobrać odpowiedni parapet
                  aluminiowy dopasowany do stylu budynku oraz oczekiwań klienta.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="order-1 md:order-2 relative rounded-lg overflow-hidden shadow-xl "
              >
                <img
                  src="/hero-bg2.png"
                  alt="Parapety aluminiowe w budynku"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Cel firmy: zdjęcie + tekst */}
        <section className="py-16 md:py-24 bg-slate-50">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative rounded-xl overflow-hidden shadow-xl bg-orange-500"
              >
                <img
                  src="/hero-bg.jpg"
                  alt="Nowoczesne parapety aluminiowe"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D4E9B]/40 to-transparent" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-[#0D4E9B] mb-6">
                  Nasz cel
                </h2>
                <p className="text-slate-700 text-lg leading-relaxed">
                  Naszym celem jest dostarczanie produktów, które łączą
                  trwałość, nowoczesny wygląd i odporność na warunki
                  atmosferyczne. Wybierając ON-TECH, inwestujesz w sprawdzone
                  rozwiązania i fachowe wsparcie na każdym etapie.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Oferta w pudełku z tłem i listą */}
        <section className="py-16 md:py-24 bg-white">
          <div className="mx-auto max-w-4xl px-6">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold text-center text-[#0D4E9B] mb-10"
            >
              W naszej ofercie znajdziesz
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="relative rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 p-6 sm:p-8 md:p-10"
            >
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 opacity-10 pointer-events-none">
                <img
                  src="/aluron.svg"
                  alt=""
                  className="h-12 sm:h-16 md:h-20 w-auto max-w-[120px] sm:max-w-none"
                  aria-hidden
                />
              </div>
              <ul className="space-y-5 relative pr-20 sm:pr-24 md:pr-28">
                {offerItems.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-start gap-4"
                  >
                    <Check className="w-6 h-6 text-[#0D4E9B] shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-base md:text-lg leading-relaxed">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 text-center text-lg text-slate-700"
            >
              Zapraszamy do kontaktu oraz zapoznania się z{" "}
              <Link
                to="/nasza-oferta/parapety-aluminiowe"
                className="font-semibold text-[#0D4E9B] underline underline-offset-2 hover:opacity-90"
              >
                naszą ofertą
              </Link>
              .
            </motion.p>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
