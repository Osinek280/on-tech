import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { OfferSection } from "../components/OfferSection";
import { ContactSection } from "../components/ContactSection";

const productFeatures = [
  "Odporne na warunki atmosferyczne",
  "Nowoczesny wygląd",
  "Trwałe aluminium",
  "Systemy Aluron",
];

export function AluminumSillsPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="py-16 bg-white" aria-labelledby="page-title">
          <div className="mx-auto max-w-7xl px-6">
            <motion.h1
              id="page-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-center mb-12 text-[#0D4E9B]"
            >
              Parapety aluminiowe zewnętrzne
            </motion.h1>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="relative rounded-xl overflow-hidden min-h-[400px]"
              >
                <div className="absolute inset-0">
                  <img
                    src="/hero-bg.jpg"
                    alt="Nowoczesne okno z parapetem aluminiowym"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
                </div>

                <div className="relative z-10 p-8 h-full flex flex-col justify-center">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                    Najwyższa jakość wykonania
                  </h2>
                  <p className="text-white text-lg leading-relaxed">
                    Oferujemy parapety aluminiowe zewnętrzne renomowanej marki
                    Aluron, które łączą trwałość, nowoczesny wygląd i odporność
                    na warunki atmosferyczne.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl p-8 border border-slate-200"
              >
                <h3 className="text-2xl font-bold text-[#0D4E9B] mb-6">
                  Charakterystyka produktu
                </h3>

                <ul className="space-y-4">
                  {productFeatures.map((feature, index) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <Check className="w-5 h-5 text-[#0D4E9B] shrink-0 mt-0.5" />
                      <span className="text-slate-700 text-base leading-relaxed">
                        {feature}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>

            <OfferSection />

            {/* Akcesoria Softline */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white py-16 sm:py-24 mb-16"
            >
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold tracking-tight text-[#0D4E9B] mb-8">
                  Akcesoria Softline
                </h2>

                <div className="space-y-12">
                  {/* ŁĄCZNIKI */}
                  <div>
                    <h3 className="text-2xl font-semibold text-[#0D4E9B] mb-6">
                      Łączniki
                    </h3>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg bg-slate-50 flex items-center justify-center">
                          <img
                            src="/lol/1.png"
                            alt="Łącznik kątowy zewnętrzny 90°"
                            className="max-h-full max-w-full object-contain group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Łącznik kątowy zewnętrzny 90°
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (LAS40/XXX/Z/90S)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/3.png"
                            alt="Łącznik kątowy wewnętrzny 90°"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Łącznik kątowy wewnętrzny 90°
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (LAS40/XXX/W/90S)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/5.png"
                            alt="Łącznik kątowy zewnętrzny 135°"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Łącznik kątowy zewnętrzny 135°
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (LAS40/XXX/Z/135S)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/7.png"
                            alt="Łącznik prosty 180°"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Łącznik prosty 180°
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (LAS40/XXX)
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ZAŚLEPKI */}
                  <div>
                    <h3 className="text-2xl font-semibold text-[#0D4E9B] mb-6">
                      Zaślepki
                    </h3>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/18.png"
                            alt="Zaślepka do tynku"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Zaślepka do tynku
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (ZAS40/XXX)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/17.png"
                            alt="Zaślepka do muru klinkierowego"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Zaślepka do muru klinkierowego
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (ZASF40/XXX)
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Akcesoria Classic */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white py-16 sm:py-24 mb-16"
            >
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold tracking-tight text-[#0D4E9B] mb-8">
                  Akcesoria Classic
                </h2>

                <div className="space-y-12">
                  {/* ŁĄCZNIKI */}
                  <div>
                    <h3 className="text-2xl font-semibold text-[#0D4E9B] mb-6">
                      Łączniki
                    </h3>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg bg-slate-50 flex items-center justify-center">
                          <img
                            src="/lol/1.png"
                            alt="Łącznik kątowy zewnętrzny 90°"
                            className="max-h-full max-w-full object-contain group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Łącznik kątowy zewnętrzny 90°
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (LAK40/XXX/Z/90S)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/3.png"
                            alt="Łącznik kątowy wewnętrzny 90°"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Łącznik kątowy wewnętrzny 90°
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (LAK40/XXX/W/90S)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/5.png"
                            alt="Łącznik kątowy zewnętrzny 135°"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Łącznik kątowy zewnętrzny 135°
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (LAK40/XXX/Z/135S)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/7.png"
                            alt="Łącznik prosty 180°"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Łącznik prosty 180°
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (LAK40/XXX)
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ZAŚLEPKI */}
                  <div>
                    <h3 className="text-2xl font-semibold text-[#0D4E9B] mb-6">
                      Zaślepki
                    </h3>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/18.png"
                            alt="Zaślepka do tynku"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Zaślepka do tynku
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (ZAK40/XXX)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="group relative">
                        <div className="aspect-square w-full overflow-hidden rounded-lg">
                          <img
                            src="/lol/17.png"
                            alt="Zaślepka do muru klinkierowego"
                            className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
                            width="400"
                            height="400"
                          />
                        </div>
                        <div className="mt-4 flex justify-between">
                          <div>
                            <h3 className="text-sm font-medium text-slate-900">
                              <span
                                className="absolute inset-0"
                                aria-hidden="true"
                              ></span>
                              Zaślepka do muru klinkierowego
                            </h3>
                            <p className="mt-1 text-sm text-slate-600">
                              (ZAKF40/XXX)
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-slate-50 rounded-xl p-8 md:p-12"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-[#0D4E9B] mb-6">
                Dlaczego warto wybrać parapety Aluron?
              </h3>
              <div className="prose prose-lg max-w-none text-slate-700">
                <p className="text-lg leading-relaxed mb-4">
                  Parapety aluminiowe zewnętrzne marki Aluron to doskonałe
                  rozwiązanie dla wszystkich, którzy cenią sobie trwałość,
                  estetykę i nowoczesny wygląd. Produkty te są w pełni odporne
                  na działanie warunków atmosferycznych, w tym deszcz, śnieg,
                  mróz i promieniowanie UV.
                </p>
                <p className="text-lg leading-relaxed mb-4">
                  Dzięki zastosowaniu wysokiej jakości aluminium, nasze parapety
                  zachowują swój pierwotny wygląd przez wiele lat, nie wymagając
                  specjalnej konserwacji. Są dostępne w różnych kolorach i
                  wymiarach, co pozwala na idealne dopasowanie do stylu każdego
                  budynku.
                </p>
                <p className="text-lg leading-relaxed">
                  Oferujemy profesjonalne doradztwo przy wyborze odpowiedniego
                  parapetu, pomagając dobrać produkt, który najlepiej spełni
                  oczekiwania klienta i dopasuje się do charakteru budynku.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
