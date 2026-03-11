import { motion } from "framer-motion";
import { Button } from "./ui/button";

export function CTASection() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      aria-labelledby="cta-title"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#1e3a5f] to-slate-900" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <h2
          id="cta-title"
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
        >
          Szukasz trwałych i nowoczesnych parapetów aluminiowych?
        </h2>
        <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
          Skontaktuj się z nami i otrzymaj indywidualną wycenę. Odpowiadamy w
          ciągu 24 godzin.
        </p>
        <a
          href="#kontakt"
          onClick={(e) => {
            e.preventDefault();
            const target = document.querySelector("#kontakt");
            if (target) {
              target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }}
        >
          <Button
            size="lg"
            className="bg-white text-slate-900 hover:bg-slate-100 text-lg px-10"
            aria-label="Poproś o wycenę parapetów"
          >
            Poproś o wycenę
          </Button>
        </a>
      </motion.div>
    </section>
  );
}
