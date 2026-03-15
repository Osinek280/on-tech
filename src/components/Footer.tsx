import { Phone, Mail, MapPin, Facebook } from "lucide-react";

const footerLinks = [
  { href: "#", label: "Strona główna" },
  { href: "#oferta", label: "Parapety aluminiowe" },
  // { href: "#realizacje", label: "Realizacje" },
  { href: "#o-firmie", label: "O firmie" },
  { href: "#kontakt", label: "Kontakt" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/profile.php?id=61556478644334",
    icon: Facebook,
    label: "Facebook",
  },
  // { href: "#", icon: Instagram, label: "Instagram" },
  // { href: "#", icon: Linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Logo & short info */}
          <div className="lg:col-span-1">
            <a
              href="#"
              className="text-xl font-bold text-white tracking-tight inline-block mb-4"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="/path3.svg"
                  alt="Logo ON-TECH"
                  className="h-10 w-auto"
                />

                <div className="flex flex-col leading-none">
                  <span
                    className="text-3xl font-extrabold tracking-wide transition-colors duration-700 ease-out"
                    // style={{
                    //   color: scrollThreshold < 0.5
                    //     ? `rgba(255, 255, 255, ${1 - scrollThreshold * 0.4})`
                    //     : `rgba(30, 58, 95, ${0.5 + (scrollThreshold - 0.5) * 0.5})`
                    // }}
                  >
                    ON-TECH
                  </span>
                  {/* <p
                    className="text-xs uppercase tracking-wider transition-colors duration-700 ease-out"
                  // style={{
                  //   color: scrollThreshold < 0.5
                  //     ? `rgba(255, 255, 255, ${0.8 - scrollThreshold * 0.4})`
                  //     : `rgba(107, 114, 128, ${0.3 + (scrollThreshold - 0.5) * 0.7})`
                  // }}
                  >
                    parapety aluminiowe • aluron
                  </p> */}
                </div>
              </div>
              {/* Parapety<span className="text-slate-400">Premium</span> */}
            </a>
            <p className="text-slate-400 text-sm leading-relaxed">
              Parapety zewnętrzne aluminiowe <br /> nowoczesne rozwiązania dla
              Twojego domu.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Nawigacja</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                    onClick={(e) => {
                      if (link.href.startsWith("#")) {
                        e.preventDefault();
                        const target = document.querySelector(link.href);
                        if (target) {
                          target.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }
                      }
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Kontakt</h3>
            <ul className="space-y-3" role="list">
              <li>
                <a
                  href="tel:+48123456789"
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden />
                  +48 602 366 104
                </a>
              </li>
              <li>
                <a
                  href="mailto:biuro@on-tech.net.pl"
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden />
                  biuro@on-tech.net.pl
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
                <span>ul. Wypoczynkowa 14, 42-480 Poręba</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-white mb-4">Social media</h3>
            <div className="flex gap-4">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#1e3a5f] hover:text-white transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} Parapety Premium. Wszystkie prawa
          zastrzeżone.
        </div>
      </div>
    </footer>
  );
}
