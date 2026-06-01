import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock, Send } from "lucide-react";

const WHATSAPP_NUMBER = "51981287186";

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola Dr. Jair, soy ${form.name}.%0ATeléfono: ${form.phone}%0ACorreo: ${form.email}%0AMensaje: ${form.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-hero text-white p-10 lg:p-14 mb-16 shadow-premium"
        >
          <div className="absolute -top-20 -right-20 h-72 w-72 bg-turquoise/30 blur-3xl rounded-full" />
          <div className="relative grid lg:grid-cols-[1.4fr_auto] gap-8 items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                Agenda tu evaluación odontológica hoy
              </h2>
              <p className="text-white/85 text-lg max-w-xl">
                Recibe una atención profesional enfocada en tu salud y bienestar.
              </p>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-turquoise text-brand-dark font-bold px-8 py-4 rounded-full hover:bg-white transition-all whitespace-nowrap"
            >
              <MessageCircle className="h-5 w-5" />
              AGENDAR POR WHATSAPP
            </a>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-brand font-semibold mb-3">Contacto</div>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-brand-dark mb-6">Visítanos en Bellavista, Callao</h3>

            <div className="space-y-4 mb-8">
              {[
                { icon: Phone, label: "Teléfono", value: "+51 981 287 186", href: "tel:+51981287186" },
                { icon: MessageCircle, label: "WhatsApp", value: "+51 981 287 186", href: `https://wa.me/${WHATSAPP_NUMBER}` },
                { icon: MapPin, label: "Dirección", value: "Av. Bellavista 123, Callao, Perú", href: "#" },
                { icon: Clock, label: "Horario", value: "Lun – Sáb · 9:00 a.m. – 7:00 p.m.", href: "#" },
              ].map((c, i) => (
                <a
                  key={i}
                  href={c.href}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-card hover:shadow-premium transition-shadow"
                >
                  <div className="h-12 w-12 rounded-xl bg-brand text-white grid place-items-center">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                    <div className="font-semibold text-brand-dark">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden shadow-card">
              <iframe
                title="Ubicación consultorio"
                src="https://www.google.com/maps?q=Bellavista,+Callao,+Per%C3%BA&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <form onSubmit={submit} className="bg-white p-8 rounded-3xl shadow-card space-y-4 h-fit">
            <h3 className="font-display text-2xl font-bold text-brand-dark mb-2">Envíanos un mensaje</h3>
            <p className="text-sm text-muted-foreground mb-4">Te responderemos por WhatsApp.</p>

            {[
              { key: "name", label: "Nombre", type: "text" },
              { key: "phone", label: "Teléfono", type: "tel" },
              { key: "email", label: "Correo", type: "email" },
            ].map((f) => (
              <div key={f.key}>
                <label className="text-xs font-medium text-brand-dark/80">{f.label}</label>
                <input
                  required
                  type={f.type}
                  value={(form as Record<string, string>)[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
                />
              </div>
            ))}
            <div>
              <label className="text-xs font-medium text-brand-dark/80">Mensaje</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold py-3.5 rounded-full hover:bg-brand-dark transition-colors"
            >
              <Send className="h-4 w-4" /> Enviar a WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}