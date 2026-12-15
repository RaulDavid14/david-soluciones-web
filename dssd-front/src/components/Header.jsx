import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button, Icon } from "./ui";

const links = [
  { href: "#services", label: "Servicios" },
  { href: "#process", label: "Proceso" },
  { href: "#benefits", label: "Beneficios" },
];

export default function Header({ onOpenModal }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // El header es transparente arriba y se vuelve sólido al hacer scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-300 border-b ${
        solid ? "bg-surface/85 backdrop-blur-lg border-line" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 h-18">
        <a href="#home" className="flex items-center gap-3 text-fg font-semibold text-lg">
          <img src="/img/logo.png" alt="" className="w-8 h-8 object-contain" />
          David Soluciones TI
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-fg-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="relative hover:text-fg transition group">
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent-gradient transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <Button size="sm" onClick={onOpenModal} className="hidden md:inline-flex">
          Cotizar proyecto
        </Button>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-fg p-2 -mr-2"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-line"
          >
            <div className="flex flex-col gap-2 px-6 py-6 text-fg-muted">
              {links.map((l) => (
                <a
                  key={l.href}
                  onClick={() => setOpen(false)}
                  href={l.href}
                  className="py-3 border-b border-line hover:text-fg"
                >
                  {l.label}
                </a>
              ))}
              <Button
                fullWidth
                className="mt-4"
                onClick={() => {
                  setOpen(false);
                  onOpenModal();
                }}
              >
                Cotizar proyecto
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
