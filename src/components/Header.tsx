import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";

const navLinks = [
  { href: "/", label: "Strona główna", isRoute: true },
  { href: "/nasza-oferta/parapety-aluminiowe", label: "Parapety aluminiowe", isRoute: true },
  { href: "#realizacje", label: "Realizacje", isRoute: false },
  { href: "#o-firmie", label: "O firmie", isRoute: false },
  { href: "#kontakt", label: "Kontakt", isRoute: false },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  useEffect(() => {
    if (!isHomePage) {
      // Na innych stronach ustawiamy scrollThreshold na maksimum
      setScrollY(250);
      return;
    }

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  // Obliczamy stopień przejścia (0-1) na podstawie scrollY
  // Próg zaczyna się od 100px i kończy przy 250px - płynniejsze przejście
  // Na innych stronach niż główna, zawsze ustawiamy na maksimum (1)
  const scrollThreshold = isHomePage
    ? Math.min(Math.max((scrollY - 100) / 150, 0), 1)
    : 1;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out"
      style={{
        boxShadow: scrollThreshold > 0.3 
          ? `0 10px 15px -3px rgba(0, 0, 0, ${0.1 * scrollThreshold}), 0 4px 6px -2px rgba(0, 0, 0, ${0.05 * scrollThreshold})`
          : "none"
      }}
      role="banner"
    >
      <nav
        className="w-full flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-700 ease-out"
        style={{
          backdropFilter: `blur(${8 + scrollThreshold * 12}px)`,
          backgroundColor: `rgba(255, 255, 255, ${0.1 + scrollThreshold * 0.85})`,
          borderBottomColor: `rgba(${scrollThreshold > 0.5 ? '226, 232, 240' : '255, 255, 255'}, ${0.2 + scrollThreshold * 0.6})`,
        }}
        aria-label="Główne menu nawigacji"
      >
        <Link
          to="/"
          className="transition-colors duration-500"
          aria-label="Strona główna - Parapety Aluminiowe"
          onClick={() => {
            if (location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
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
                style={{
                  color: scrollThreshold < 0.5
                    ? `rgba(255, 255, 255, ${1 - scrollThreshold * 0.4})`
                    : `rgba(30, 58, 95, ${0.5 + (scrollThreshold - 0.5) * 0.5})`
                }}
              >
                ON-TECH
              </span>
              <p
                className="text-xs uppercase tracking-wider transition-colors duration-700 ease-out"
                style={{
                  color: scrollThreshold < 0.5
                    ? `rgba(255, 255, 255, ${0.8 - scrollThreshold * 0.4})`
                    : `rgba(107, 114, 128, ${0.3 + (scrollThreshold - 0.5) * 0.7})`
                }}
              >
                parapety aluminiowe • aluron
              </p>
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.href}
                to={link.href}
                className="transition-colors text-sm font-medium duration-700 ease-out hover:opacity-80"
                style={{
                  color: scrollThreshold > 0.5
                    ? `rgba(${71 + (scrollThreshold - 0.5) * 100}, ${85 + (scrollThreshold - 0.5) * 100}, ${105 + (scrollThreshold - 0.5) * 100}, ${0.6 + scrollThreshold * 0.4})`
                    : `rgba(255, 255, 255, ${0.9 - scrollThreshold * 0.3})`
                }}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors text-sm font-medium duration-700 ease-out hover:opacity-80"
                style={{
                  color: scrollThreshold > 0.5
                    ? `rgba(${71 + (scrollThreshold - 0.5) * 100}, ${85 + (scrollThreshold - 0.5) * 100}, ${105 + (scrollThreshold - 0.5) * 100}, ${0.6 + scrollThreshold * 0.4})`
                    : `rgba(255, 255, 255, ${0.9 - scrollThreshold * 0.3})`
                }}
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
            )
          )}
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
            {/* <Button
              size="md"
              aria-label="Wyceń parapet"
              className="transition-all duration-700 ease-out cursor-pointer"
              style={
                scrollThreshold < 0.3
                  ? {
                      backgroundColor: `rgba(255, 255, 255, ${0.2 - scrollThreshold * 0.1})`,
                      color: "white",
                      borderColor: `rgba(255, 255, 255, ${0.3 - scrollThreshold * 0.1})`,
                    }
                  : {}
              }
            >
              Wyceń parapet
            </Button> */}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2 transition-colors duration-700 ease-out"
          style={{
            color: scrollThreshold > 0.5
              ? `rgba(51, 65, 85, ${0.7 + scrollThreshold * 0.3})`
              : `rgba(255, 255, 255, ${1 - scrollThreshold * 0.3})`
          }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden backdrop-blur-xl border-b transition-all duration-700 ease-out"
            style={{
              backgroundColor: `rgba(255, 255, 255, ${0.1 + scrollThreshold * 0.85})`,
              borderBottomColor: `rgba(${scrollThreshold > 0.5 ? '226, 232, 240' : '255, 255, 255'}, ${0.2 + scrollThreshold * 0.6})`,
            }}
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) =>
                link.isRoute ? (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="py-2 font-medium transition-colors duration-700 ease-out"
                    style={{
                      color: scrollThreshold > 0.5
                        ? `rgba(${71 + (scrollThreshold - 0.5) * 100}, ${85 + (scrollThreshold - 0.5) * 100}, ${105 + (scrollThreshold - 0.5) * 100}, ${0.6 + scrollThreshold * 0.4})`
                        : `rgba(255, 255, 255, ${0.9 - scrollThreshold * 0.3})`
                    }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    className="py-2 font-medium transition-colors duration-700 ease-out"
                    style={{
                      color: scrollThreshold > 0.5
                        ? `rgba(${71 + (scrollThreshold - 0.5) * 100}, ${85 + (scrollThreshold - 0.5) * 100}, ${105 + (scrollThreshold - 0.5) * 100}, ${0.6 + scrollThreshold * 0.4})`
                        : `rgba(255, 255, 255, ${0.9 - scrollThreshold * 0.3})`
                    }}
                    onClick={(e) => {
                      setMobileOpen(false);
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
                )
              )}
              <a
                href="#kontakt"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  const target = document.querySelector("#kontakt");
                  if (target) {
                    target.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }}
              >
                <Button className="w-full" size="lg">
                  Wyceń parapet
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
