import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const items = [
  { q: "¿Realizan evaluaciones odontológicas?", a: "Sí. Cada paciente inicia con una evaluación integral para diseñar un plan de tratamiento personalizado." },
  { q: "¿Atienden urgencias?", a: "Atendemos urgencias odontológicas según disponibilidad. Comunícate por WhatsApp para coordinar tu cita." },
  { q: "¿Realizan extracciones de muelas del juicio?", a: "Sí, realizamos extracciones simples y quirúrgicas con técnicas modernas y seguras." },
  { q: "¿Cuánto dura una limpieza dental?", a: "Una limpieza dental profesional toma entre 45 y 60 minutos según el caso." },
  { q: "¿Puedo agendar por WhatsApp?", a: "Por supuesto, este es nuestro canal principal de citas para una atención rápida y personalizada." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-[0.25em] text-brand font-semibold mb-3">Preguntas frecuentes</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark">
            Resolvemos tus <span className="text-brand">dudas</span>
          </h2>
        </div>

        <div className="space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="rounded-2xl border border-border bg-gradient-soft overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-display font-semibold text-brand-dark">{it.q}</span>
                  <Plus className={`h-5 w-5 text-brand transition-transform ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-5"
                    >
                      <p className="pb-5 text-muted-foreground leading-relaxed">{it.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}