import { motion } from "framer-motion";

const classicFeatures = [
  {
    icon: "/public/classicicon.svg",
    alt: "Kanciasty kształt profili aluminiowych",
    label: "Kanciasty kształt profili aluminiowych",
  },
  {
    icon: "/public/tickness.svg",
    alt: "Średnia grubość parapetów wynosząca ok. 2 mm",
    label: "Średnia grubość parapetów wynosząca ok. 2 mm",
  },
  {
    icon: "/public/meter.svg",
    alt: "Zróżnicowane szerokości parapetów od 50 do 380 mm",
    label: "Zróżnicowane szerokości parapetów od 50 do 380 mm",
  },
  {
    icon: "/public/speaker.svg",
    alt: "Ekstrudowane aluminium zapewniające komfort akustyczny",
    label:
      "Ekstrudowane aluminium zapewniające komfort akustyczny wewnątrz pomieszczenia",
  },
  {
    icon: "/public/fire.svg",
    alt: "Możliwość spawania parapetów pod różnym kątem",
    label: "Możliwość spawania parapetów pod różnym kątem",
  },
];

const softlineFeatures = [
  {
    icon: "/public/softicon.svg",
    alt: "Zaokrąglony kształt profili aluminiowych",
    label: "Zaokrąglony kształt profili aluminiowych",
  },
  {
    icon: "/public/tickness.svg",
    alt: "Średnia grubość parapetów wynosząca ok. 2 mm",
    label: "Średnia grubość parapetów wynosząca ok. 2 mm",
  },
  {
    icon: "/public/meter.svg",
    alt: "Zróżnicowane szerokości parapetów od 150 do 300 mm",
    label: "Zróżnicowane szerokości parapetów od 150 do 300 mm",
  },
  {
    icon: "/public/speaker.svg",
    alt: "Ekstrudowane aluminium zapewniające komfort akustyczny",
    label:
      "Ekstrudowane aluminium zapewniające komfort akustyczny wewnątrz pomieszczenia",
  },
  {
    icon: "/public/fire.svg",
    alt: "Możliwość spawania parapetów pod różnym kątem",
    label: "Możliwość spawania parapetów pod różnym kątem",
  },
];

interface ProductCardProps {
  title: string;
  features: { icon: string; alt: string; label: string }[];
  images: { src: string; alt: string }[];
  index: number;
}

function ProductCard({ title, features, images, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <h3 className="text-2xl font-bold mb-4 text-center tracking-wide text-slate-900">
        {title}
      </h3>
      <div className="rounded-lg p-6 shadow-xl bg-white hover:shadow-2xl transition-shadow duration-300">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature) => (
            <li key={feature.label} className="flex items-center space-x-3">
              <div className="bg-[#918F90] w-11 h-11 flex items-center justify-center shrink-0">
                <img
                  src={feature.icon}
                  alt={feature.alt}
                  width={20}
                  height={20}
                />
              </div>
              <span className="text-sm text-gray-700">{feature.label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {images.map((img) => (
            <div key={img.src} className="flex justify-center items-center">
              <img
                src={img.src}
                alt={img.alt}
                width={500}
                height={500}
                className="object-contain max-w-full rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function OfferSection() {
  return (
    <section
      id="oferta"
      className="max-w-7xl mx-auto px-6 py-20"
      aria-labelledby="offer-title"
    >
      <motion.h2
        id="offer-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12 text-slate-900"
      >
        Nasza oferta
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10">
        <ProductCard
          title="Classic"
          features={classicFeatures}
          images={[
            { src: "/public/class.png", alt: "Classic parapet - widok" },
            {
              src: "/public/class-raw.png",
              alt: "Classic parapet - przekrój",
            },
          ]}
          index={0}
        />
        <ProductCard
          title="Softline"
          features={softlineFeatures}
          images={[
            { src: "/public/soft.png", alt: "Softline parapet - widok" },
            {
              src: "/public/soft-raw.png",
              alt: "Softline parapet - przekrój",
            },
          ]}
          index={1}
        />
      </div>
    </section>
  );
}
