import { motion } from "framer-motion";
import { HeartHandshake, Cpu, Award, MapPin, MessageSquareHeart } from "lucide-react";

const items = [
  { icon: HeartHandshake, t: "Atención Personalizada", d: "Cada tratamiento se diseña según las necesidades del paciente." },
  { icon: Cpu, t: "Tecnología Moderna", d: "Equipamiento actualizado para diagnósticos más precisos." },
  { icon: Award, t: "Experiencia Profesional", d: "Atención basada en buenas prácticas clínicas." },
  { icon: MapPin, t: "Ubicación Accesible", d: "Consultorio estratégicamente ubicado para tu comodidad." },
  { icon: MessageSquareHeart, t: "Seguimiento Constante", d: "Acompañamiento durante todo el tratamiento." },
];

export function Benefits() {
  return (
    <section className="py-24 lg:py-32 bg-brand-dark text-white relative overflow-hidden">
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-turquoise/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-turquoise font-semibold mb-3">¿Por qué elegirnos?</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Una experiencia odontológica diferente
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="p-7 rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-turquoise text-brand-dark grid place-items-center mb-4">
                <it.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{it.t}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{it.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}