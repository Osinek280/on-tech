import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section
      className="relative min-h-[70vh] flex items-center overflow-hidden pt-20"
      aria-labelledby="hero-title"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Nowoczesny dom z oknem i parapetem aluminiowym"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-slate-900/85 via-slate-900/60 to-slate-900/30" />
      </div>

      <div className="relative z-10 max-w-7xl px-6 md:px-12 lg:px-32 py-24 flex flex-col lg:flex-row lg:items-center lg:justify-start gap-12">
        {/* Left content */}
        <div className="max-w-2xl">
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight"
          >
            Parapety zewnętrzne{" "}
            <span className="text-slate-300">aluminiowe</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-slate-300 leading-relaxed"
          >
            Trwałość • Nowoczesny wygląd
            <br />
            Odporność na warunki atmosferyczne
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#oferta"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector("#oferta");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
            >
              <Button
                size="lg"
                className="group gap-2"
                aria-label="Sprawdź ofertę parapetów"
              >
                Sprawdź ofertę
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  aria-hidden
                />
              </Button>
            </a>
            <a
              href="#realizacje"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector("#realizacje");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
            >
              {/* <Button
                variant="outline"
                size="lg"
                className="border-white/50 text-white hover:bg-white/10 hover:border-white/70"
              >
                Zobacz realizacje
              </Button> */}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
