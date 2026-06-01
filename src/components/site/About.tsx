import { motion } from "framer-motion";
import { CheckCircle2, Stethoscope, Microscope, ShieldCheck } from "lucide-react";
import doctor from "@/assets/doctor.jpg";

const points = [
  { icon: Stethoscope, t: "Atención personalizada", d: "Cada paciente recibe un plan único." },
  { icon: Microscope, t: "Diagnóstico integral", d: "Evaluación completa antes de tratar." },
  { icon: ShieldCheck, t: "Tratamientos modernos", d: "Técnicas y equipos actualizados." },
  { icon: CheckCircle2, t: "Enfoque preventivo", d: "Cuidamos hoy, evitamos mañana." },
];

export function About() {
  return (
    <section id="sobre" className="py-24 lg:py-32 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] max-w-md rounded-[2rem] overflow-hidden shadow-premium">
            <img src={doctor} alt="Dr. Jair Clavijo" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-2 sm:right-10 bg-brand text-white rounded-2xl p-5 shadow-premium max-w-[220px]">
            <div className="font-display font-bold text-3xl">+500</div>
            <div className="text-xs text-white/80 mt-1">Sonrisas transformadas con confianza</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-xs uppercase tracking-[0.25em] text-brand font-semibold mb-3">Sobre el doctor</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark mb-6 leading-tight">
            Conoce al <span className="text-brand">Dr. Jair Clavijo</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            Odontólogo comprometido con ofrecer tratamientos integrales que combinan experiencia, tecnología y atención cercana para ayudar a cada paciente a recuperar la salud y confianza en su sonrisa.
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {points.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-3 p-4 bg-white rounded-2xl shadow-card"
              >
                <div className="h-10 w-10 shrink-0 rounded-xl bg-turquoise/15 grid place-items-center text-brand">
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-semibold text-brand-dark">{p.t}</div>
                  <div className="text-sm text-muted-foreground">{p.d}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}