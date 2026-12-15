import { motion } from "framer-motion";
import { Button, Icon } from "../components/ui";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const highlights = ["Escalable", "Seguro", "Sin puntos ciegos"];

export default function Hero({ onOpenModal }) {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center overflow-hidden pt-24 pb-16">
      <motion.video
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      />

      {/* Capas: oscurecer a la izquierda (texto) y fundir hacia la siguiente sección */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/40" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      <div className="absolute -left-40 top-1/3 w-[32rem] h-[32rem] rounded-full bg-accent-from/20 blur-3xl" />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 w-full"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-3xl">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-sm text-accent-hover"
          >
            <span className="w-2 h-2 rounded-full bg-accent-hover animate-pulse" />
            Desarrollo de software a la medida
          </motion.span>

          <motion.h1
            variants={item}
            className="font-bold tracking-tight text-fg text-balance mb-6
              text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05]"
          >
            Soluciones tecnológicas críticas para empresas que{" "}
            <span className="text-accent-gradient">no pueden fallar</span>
          </motion.h1>

          <motion.p variants={item} className="text-fg-muted max-w-2xl text-lg md:text-xl leading-relaxed">
            Diseñamos, construimos y auditamos sistemas para que tu operación sea
            escalable, segura y sin puntos ciegos.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={onOpenModal}>
              Cotiza tu proyecto
              <Icon name="arrow" className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="secondary" href="#services">
              Ver servicios
            </Button>
          </motion.div>

          <motion.ul variants={item} className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-fg-subtle">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-accent-hover" />
                {h}
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
}
