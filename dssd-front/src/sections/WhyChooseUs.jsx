import { motion } from "framer-motion";
import { Section, SectionHeader, Card, IconBadge } from "../components/ui";

const reasons = [
  { icon: "briefcase", title: "Enfoque profesional", desc: "Procesos claros, comunicación constante y entregables definidos." },
  { icon: "lock", title: "Seguridad y confianza", desc: "Trabajamos bajo buenas prácticas, confidencialidad y alcance definido." },
  { icon: "target", title: "Soluciones a la medida", desc: "Nada genérico, cada proyecto se adapta a tu necesidad real." },
];

export default function WhyChooseUs() {
  return (
    <Section id="benefits" background="surface">
      <SectionHeader
        eyebrow="Beneficios"
        title="¿Por qué elegirnos?"
        description="No solo desarrollamos software, construimos soluciones confiables alineadas a tu negocio."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
          >
            <Card variant="plain" interactive className="h-full border border-line text-center">
              <IconBadge name={r.icon} className="mb-6 w-14 h-14" />
              <h3 className="text-2xl font-semibold text-fg mb-3">{r.title}</h3>
              <p className="text-fg-subtle text-lg">{r.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
