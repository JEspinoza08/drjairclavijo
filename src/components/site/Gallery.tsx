import { motion } from "framer-motion";
import clinic from "@/assets/clinic.jpg";
import smile1 from "@/assets/smile1.jpg";
import smile2 from "@/assets/smile2.jpg";
import procedure from "@/assets/procedure.jpg";
import tools from "@/assets/tools.jpg";
import patient from "@/assets/patient.jpg";

const items = [
  { src: smile1, label: "Resultados estéticos", span: "row-span-2" },
  { src: clinic, label: "Consultorio moderno", span: "" },
  { src: procedure, label: "Procedimientos seguros", span: "" },
  { src: patient, label: "Pacientes felices", span: "row-span-2" },
  { src: tools, label: "Tecnología precisa", span: "" },
  { src: smile2, label: "Sonrisas transformadas", span: "" },
];

export function Gallery() {
  return (
    <section id="casos" className="py-24 lg:py-32 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-brand font-semibold mb-3">Galería</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark">
            Transformando <span className="text-brand">Sonrisas</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
          {items.map((it, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl shadow-card ${it.span}`}
            >
              <img src={it.src} alt={it.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <figcaption className="absolute bottom-4 left-4 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {it.label}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}