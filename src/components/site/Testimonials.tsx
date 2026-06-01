import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const items = [
  { name: "María L.", text: "Excelente atención y mucha paciencia para explicar cada procedimiento." },
  { name: "Carlos M.", text: "Me sentí muy cómodo durante todo el tratamiento. Recomendado 100%." },
  { name: "Ana P.", text: "Profesionalismo y confianza desde la primera consulta." },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-brand font-semibold mb-3">Testimonios</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark">
            Lo que dicen nuestros <span className="text-brand">pacientes</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 rounded-3xl bg-gradient-soft border border-border shadow-card"
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-turquoise/30" />
              <div className="flex gap-0.5 mb-4 text-turquoise">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-brand-dark/90 leading-relaxed mb-6">"{t.text}"</p>
              <footer className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand text-white grid place-items-center font-semibold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-brand-dark text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">Paciente verificado</div>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}