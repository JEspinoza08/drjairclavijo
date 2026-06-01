import { motion } from "framer-motion";
import { Stethoscope, Sparkles, Scissors, Smile, Wrench, Layers } from "lucide-react";

const services = [
  { icon: Stethoscope, t: "Evaluación Odontológica Integral", d: "Diagnóstico completo para diseñar el mejor plan de tratamiento." },
  { icon: Sparkles, t: "Limpieza Dental Profesional", d: "Eliminación de placa bacteriana y prevención de enfermedades bucales." },
  { icon: Scissors, t: "Extracción de Muelas del Juicio", d: "Procedimientos seguros y personalizados con técnicas modernas." },
  { icon: Smile, t: "Blanqueamiento Dental", d: "Sonrisa más brillante y estética con tecnología profesional." },
  { icon: Wrench, t: "Restauraciones Dentales", d: "Recuperación funcional y estética de piezas dañadas." },
  { icon: Layers, t: "Rehabilitación Oral", d: "Soluciones integrales para recuperar función y apariencia." },
];

export function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-brand font-semibold mb-3">Nuestros servicios</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark mb-4">
            Tratamientos pensados <span className="text-brand">para ti</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Una atención completa con tecnología moderna y enfoque humano.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="group relative p-8 rounded-3xl bg-gradient-soft border border-border hover:border-turquoise hover:shadow-premium transition-all duration-300"
            >
              <div className="h-14 w-14 rounded-2xl bg-brand grid place-items-center text-white mb-5 group-hover:bg-turquoise group-hover:text-brand-dark transition-colors">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="font-display font-semibold text-xl text-brand-dark mb-2">{s.t}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.d}</p>
              <div className="absolute top-6 right-6 text-xs text-brand/30 font-display font-bold">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}