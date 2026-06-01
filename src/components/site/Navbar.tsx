import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Calendar } from "lucide-react";
import logo from "@/assets/logo.png";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre", label: "Sobre Mí" },
  { href: "#servicios", label: "Servicios" },
  { href: "#casos", label: "Casos" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-dark/95 backdrop-blur-xl shadow-card"
          : "bg-brand-dark/85 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="h-11 w-11 rounded-xl bg-white/10 backdrop-blur grid place-items-center ring-1 ring-white/20">
            <img src={logo} alt="Dr. Jair Clavijo" className="h-8 w-8 object-contain" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-white text-[15px] tracking-wide">DR. JAIR CLAVIJO</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-turquoise">Odontología Integral</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/85 hover:text-white relative transition-colors after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-turquoise hover:after:w-full after:transition-all"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          className="hidden lg:inline-flex items-center gap-2 bg-turquoise text-brand-dark font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-white transition-all shadow-premium"
        >
          <Calendar className="h-4 w-4" />
          Agendar Cita
        </a>

        <button
          aria-label="Menú"
          className="lg:hidden text-white p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-brand-dark border-t border-white/10"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/90 font-medium py-2 border-b border-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-turquoise text-brand-dark font-semibold px-5 py-3 rounded-full"
            >
              <Calendar className="h-4 w-4" /> Agendar Cita
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}