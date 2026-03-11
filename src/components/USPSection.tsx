import { motion } from "framer-motion";
import {
  CloudRain,
  Box,
  Palette,
  Clock,
  type LucideIcon,
} from "lucide-react";

const usps = [
  {
    icon: CloudRain,
    title: "Odporność na warunki atmosferyczne",
    description:
      "Aluminium wytrzymuje mróz, upał i wilgoć — idealne na zewnętrzne zastosowania.",
  },
  {
    icon: Box,
    title: "Trwałe aluminium",
    description:
      "Materiał o najwyższej jakości, który zachowa estetykę przez dziesiątki lat.",
  },
  {
    icon: Palette,
    title: "Nowoczesny design",
    description:
      "Eleganckie linie i szeroka paleta RAL — dopasowanie do każdej elewacji.",
  },
  {
    icon: Clock,
    title: "Szybka realizacja",
    description:
      "Sprawny proces od wyceny do montażu — realizujemy zlecenia w ustalonym terminie.",
  },
];

function USPCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group rounded-2xl bg-white p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/60 hover:border-slate-200 transition-all duration-300"
    >
      <div className="mb-4 inline-flex rounded-xl bg-slate-100 p-3 group-hover:bg-[#1e3a5f] group-hover:text-white transition-colors duration-300">
        <Icon className="w-6 h-6" aria-hidden />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </motion.article>
  );
}

export function USPSection() {
  return (
    <section
      className="py-24 bg-slate-50/50"
      aria-labelledby="usp-title"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          id="usp-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-4"
        >
          Dlaczego parapety aluminiowe?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-slate-600 text-center max-w-2xl mx-auto mb-16"
        >
          Rozwiązania, które łączą trwałość, estetykę i funkcjonalność
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {usps.map((usp, i) => (
            <USPCard key={usp.title} {...usp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
