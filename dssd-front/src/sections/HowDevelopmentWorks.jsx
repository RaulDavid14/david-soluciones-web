import { motion } from "framer-motion";
import { Section, SectionHeader, Card } from "../components/ui";

const steps = [
  { n: "01", title: "Defines tu necesidad", desc: "Nos explicas tu problema, proceso o idea a través del formulario guiado." },
  { n: "02", title: "Diseñamos la solución", desc: "Analizamos, proponemos arquitectura, alcance y estimaciones." },
  { n: "03", title: "Apruebas la propuesta", desc: "Recibes un plan de trabajo por fases con costos y tiempos claros." },
  { n: "04", title: "Construimos", desc: "Desarrollamos el sistema con entregas, pruebas y seguimiento continuo." },
];

export default function HowDevelopmentWorks() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Metodología"
        title="¿Cómo hacemos un desarrollo a la medida?"
        description="Un proceso consultivo diseñado para construir sistemas que sí funcionan en el mundo real."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
          >
            <Card interactive className="relative h-full overflow-hidden group">
              {/* Número grande de fondo */}
              <span className="absolute -top-4 -right-2 text-8xl font-bold text-fg/5 select-none transition group-hover:text-accent/10">
                {s.n}
              </span>
              <span className="relative text-4xl font-bold text-accent-gradient">{s.n}</span>
              <h3 className="relative text-xl md:text-2xl font-semibold text-fg mt-6 mb-3">{s.title}</h3>
              <p className="relative text-fg-subtle">{s.desc}</p>
              {/* Barra inferior que aparece al pasar el mouse */}
              <span className="absolute bottom-0 left-0 h-1 w-0 bg-accent-gradient transition-all duration-500 group-hover:w-full" />
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
