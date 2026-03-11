import { motion } from "framer-motion";
import { Button } from "./ui/button";

const realizations = [
  {
    id: 1,
    title: "Dom jednorodzinny — RAL 7016",
    location: "Mazowieckie",
    image: "/hero-bg.jpg",
    description:
      "Parapety aluminiowe w odcieniu antracytu na elewacji z cegły klinkierowej.",
  },
  {
    id: 2,
    title: "Nowoczesna willa — RAL 9010",
    location: "Małopolska",
    image: "/hero-bg.jpg",
    description: "Białe parapety na minimalistycznej elewacji tynkowanej.",
  },
  {
    id: 3,
    title: "Dom pasywny — RAL 9005",
    location: "Pomorskie",
    image: "/hero-bg.jpg",
    description: "Czarne parapety aluminiowe w standardzie energooszczędnym.",
  },
  {
    id: 4,
    title: "Kamienica zabytkowa — RAL 7024",
    location: "Śląsk",
    image: "/hero-bg.jpg",
    description: "Grafitowe parapety dopasowane do historycznej elewacji.",
  },
  {
    id: 5,
    title: "Biurowiec — RAL 7016",
    location: "Warszawa",
    image: "/hero-bg.jpg",
    description: "Realizacja komercyjna — parapety w systemie aluminiowym.",
  },
  {
    id: 6,
    title: "Dom na działce leśnej — RAL 6005",
    location: "Podkarpacie",
    image: "/hero-bg.jpg",
    description: "Zielone parapety wtapiające się w naturalne otoczenie.",
  },
];

export function RealizationsSection() {
  return (
    <section
      id="realizacje"
      className="py-24 bg-white"
      aria-labelledby="realizations-title"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            id="realizations-title"
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
          >
            Nasze realizacje
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Zobacz, jak parapety aluminiowe prezentują się w różnych
            realizacjach
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {realizations.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="group rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-sm">{item.description}</p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.location}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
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
            <Button variant="outline" size="lg">
              Zobacz więcej realizacji
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
