import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { Button } from "./ui/button";

const FORMSPREE_FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID as
  | string
  | undefined;

export function ContactSection() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch(`https://formspree.io/f/mgonlzpl`, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      const data = await res.json();

      if (res.ok && !data.error) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          data.error?.message ||
            "Wysyłanie nie powiodło się. Spróbuj ponownie.",
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Błąd połączenia. Sprawdź internet i spróbuj ponownie.");
    }
  }

  return (
    <section
      id="kontakt"
      className="py-24 bg-white"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            id="contact-title"
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
          >
            Kontakt
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Napisz do nas lub zadzwoń — chętnie odpowiemy na pytania
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="rounded-2xl bg-slate-50 p-8 border border-slate-100">
              <h3 className="font-semibold text-slate-900 mb-6">
                Dane kontaktowe
              </h3>
              <ul className="space-y-4" role="list">
                <li className="flex items-center gap-3">
                  <Phone
                    className="w-5 h-5 text-[#1e3a5f] shrink-0"
                    aria-hidden
                  />
                  <a
                    href="tel:+48123456789"
                    className="text-slate-700 hover:text-[#1e3a5f] transition-colors"
                  >
                    +48 602 366 104
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail
                    className="w-5 h-5 text-[#1e3a5f] shrink-0"
                    aria-hidden
                  />
                  <a
                    href="mailto:biuro@on-tech.net.pl"
                    className="text-slate-700 hover:text-[#1e3a5f] transition-colors"
                  >
                    biuro@on-tech.net.pl
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#1e3a5f] shrink-0 mt-0.5"
                    aria-hidden
                  />
                  <span className="text-slate-700">
                    ul. Wypoczynkowa 14
                    <br />
                    42-480 Poręba
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-2xl bg-slate-50 p-8 border border-slate-100 space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Imię i nazwisko *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 transition-colors"
                placeholder="Jan Kowalski"
                aria-required="true"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                E-mail *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 transition-colors"
                placeholder="jan@example.com"
                aria-required="true"
              />
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Telefon
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 transition-colors"
                placeholder="+48 123 456 789"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Wiadomość *
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 transition-colors resize-none"
                placeholder="Opisz swój projekt lub zadaj pytanie..."
                aria-required="true"
              />
            </div>
            {status === "error" && errorMessage && (
              <p
                className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                role="alert"
              >
                {errorMessage}
              </p>
            )}
            {status === "success" && (
              <p
                className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3"
                role="status"
              >
                Wiadomość została wysłana. Odpowiemy najszybciej jak to możliwe.
              </p>
            )}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={status === "sending"}
              aria-label="Wyślij wiadomość"
            >
              {status === "sending"
                ? "Wysyłanie..."
                : status === "success"
                  ? "Wiadomość wysłana!"
                  : "Wyślij wiadomość"}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
