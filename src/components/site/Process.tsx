import { motion } from "framer-motion";
import { CalendarCheck, Search, ClipboardList, HeartPulse } from "lucide-react";

const steps = [
  { icon: CalendarCheck, t: "Agenda tu cita", d: "Reserva por WhatsApp o llámanos para coordinar tu visita." },
  { icon: Search, t: "Evaluación completa", d: "Realizamos un diagnóstico integral de tu salud bucal." },
  { icon: ClipboardList, t: "Plan personalizado", d: "Diseñamos tu tratamiento a la medida de tus necesidades." },
  { icon: HeartPulse, t: "Seguimiento continuo", d: "Te acompañamos hasta alcanzar los resultados esperados." },
];

export function Process() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-brand font-semibold mb-3">Proceso</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark">
            Así te <span className="text-brand">atendemos</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-brand/20 via-brand to-brand/20" />
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="relative mx-auto h-16 w-16 rounded-full bg-white shadow-premium grid place-items-center mb-5 ring-4 ring-surface">
                <s.icon className="h-7 w-7 text-brand" />
                <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-turquoise text-brand-dark text-xs font-bold grid place-items-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-display font-semibold text-brand-dark mb-2">{s.t}</h3>
              <p className="text-sm text-muted-foreground">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}