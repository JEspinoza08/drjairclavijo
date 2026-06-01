import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Users, Heart, Sparkles } from "lucide-react";
import doctor from "@/assets/doctor.jpg";

const WHATSAPP = "https://wa.me/51981287186?text=Hola%20Dr.%20Jair%2C%20deseo%20agendar%20una%20cita";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-hero">
      {/* Decorative orbs */}
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-turquoise/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-brand/40 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md ring-1 ring-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="h-2 w-2 rounded-full bg-turquoise animate-pulse" />
            <span className="text-xs font-medium tracking-wider uppercase">Bellavista · Callao</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6">
            Tu sonrisa merece una atención <span className="text-turquoise">profesional</span> y personalizada
          </h1>

          <p className="text-lg text-white/80 max-w-xl mb-9 leading-relaxed">
            Brindamos tratamientos odontológicos integrales enfocados en la salud, estética y bienestar de cada paciente.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-turquoise text-brand-dark font-semibold px-7 py-3.5 rounded-full hover:bg-white transition-all shadow-premium"
            >
              <MessageCircle className="h-5 w-5" />
              Agendar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 ring-1 ring-white/30 text-white font-semibold px-7 py-3.5 rounded-full transition-all backdrop-blur-md"
            >
              Conocer Servicios
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-lg">
            {[
              { icon: Users, n: "+500", l: "Pacientes Atendidos" },
              { icon: Heart, n: "100%", l: "Atención Personalizada" },
              { icon: Sparkles, n: "Moderno", l: "Consultorio Equipado" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="text-center"
              >
                <s.icon className="h-5 w-5 mx-auto mb-2 text-turquoise" />
                <div className="font-display font-bold text-xl">{s.n}</div>
                <div className="text-xs text-white/70 mt-1">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] max-w-md mx-auto">
            <div className="absolute -inset-4 bg-gradient-to-br from-turquoise/40 to-transparent blur-2xl rounded-[2rem]" />
            <div className="relative h-full w-full rounded-[2rem] overflow-hidden ring-1 ring-white/20 shadow-premium">
              <img src={doctor} alt="Dr. Jair Clavijo, odontólogo" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-xs uppercase tracking-[0.2em] text-turquoise mb-1">Tu odontólogo</div>
                <div className="font-display font-bold text-xl">Dr. Jair Clavijo</div>
                <div className="text-sm text-white/80">Odontología Integral</div>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -left-6 top-10 bg-white rounded-2xl p-4 shadow-card hidden sm:flex items-center gap-3"
            >
              <div className="h-10 w-10 rounded-full bg-turquoise/20 grid place-items-center">
                <Sparkles className="h-5 w-5 text-brand" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Citas hoy</div>
                <div className="font-display font-bold text-brand-dark">Disponibles</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}