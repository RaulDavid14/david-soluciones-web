import { motion } from "framer-motion";
import { Section, Button, Icon } from "../components/ui";

export default function CallToAction({ onOpenModal }) {
  return (
    <Section width="md">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        // Borde con degradado: contenedor con fondo degradado + interior oscuro
        className="relative rounded-3xl p-px bg-gradient-to-br from-accent-from via-accent-to/40 to-accent-from/60"
      >
        <div className="relative overflow-hidden rounded-3xl bg-surface px-8 py-16 md:px-16 md:py-20 text-center">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-64 rounded-full bg-accent-from/25 blur-3xl" />

          <h2 className="relative text-4xl md:text-5xl font-semibold text-fg mb-6 text-balance">
            ¿Cómo quieres empezar?
          </h2>
          <p className="relative text-lg md:text-xl text-fg-subtle max-w-2xl mx-auto mb-10">
            Selecciona el servicio que necesitas y entra al proceso correcto para evaluar tu caso.
          </p>

          <Button size="lg" onClick={onOpenModal} className="relative">
            Cotizar desarrollo de software
            <Icon name="arrow" className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}
