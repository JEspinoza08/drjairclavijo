import { Facebook, Instagram, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const links = ["inicio", "sobre", "servicios", "casos", "testimonios", "contacto"];
const labels: Record<string, string> = {
  inicio: "Inicio", sobre: "Sobre Mí", servicios: "Servicios",
  casos: "Casos", testimonios: "Testimonios", contacto: "Contacto",
};

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-10 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-11 w-11 rounded-xl bg-white/10 grid place-items-center">
              <img src={logo} alt="logo" className="h-8 w-8 object-contain" />
            </div>
            <div>
              <div className="font-display font-bold tracking-wide">DR. JAIR CLAVIJO</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-turquoise">Odontología Integral</div>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            Atención odontológica integral en Bellavista, Callao. Tu sonrisa es nuestra prioridad.
          </p>
        </div>

        <div>
          <div className="font-display font-semibold mb-4">Enlaces</div>
          <ul className="space-y-2 text-sm text-white/70">
            {links.map((l) => (
              <li key={l}><a href={`#${l}`} className="hover:text-turquoise transition-colors">{labels[l]}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-display font-semibold mb-4">Síguenos</div>
          <div className="flex gap-3">
            {[
              { i: Instagram, h: "https://instagram.com" },
              { i: Facebook, h: "https://facebook.com" },
              { i: MessageCircle, h: "https://wa.me/51981287186" },
            ].map((s, i) => (
              <a key={i} href={s.h} target="_blank" rel="noreferrer" className="h-10 w-10 rounded-full bg-white/10 hover:bg-turquoise hover:text-brand-dark grid place-items-center transition-colors">
                <s.i className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-wrap justify-between gap-2">
        <div>© {new Date().getFullYear()} Dr. Jair Clavijo · Odontología Integral. Todos los derechos reservados.</div>
        <div>Bellavista · Callao · Perú</div>
      </div>
    </footer>
  );
}