import { motion } from "framer-motion";
import { Section, SectionHeader, Card, Button, Icon } from "../components/ui";

const features = [
  "Soluciones web estratégicas para captación y conversión",
  "Sistemas administrativos internos",
  "APIs y servicios backend",
  "Automatización de procesos",
  "Aplicaciones web personalizadas",
];

export default function Services({ onOpenModal }) {
  return (
    <Section id="services" background="surface">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Servicios"
            title="Desarrollo de software a la medida"
            description="Creamos sistemas adaptados a tus procesos reales. Nada genérico. Nada innecesario. Solo soluciones diseñadas específicamente para tu negocio."
            className="mb-10"
          />
          <Button size="lg" onClick={onOpenModal}>
            Cotiza tu proyecto
            <Icon name="arrow" className="w-5 h-5" />
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Resplandor detrás de la tarjeta */}
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent-from/25 to-accent-to/25 blur-2xl" />

          <Card variant="featured" padding="lg" className="relative">
            <h3 className="text-2xl md:text-3xl font-semibold text-fg mb-4">
              Sistemas hechos para tu operación
            </h3>
            <p className="text-fg-muted leading-relaxed mb-8 md:text-lg">
              Analizamos tu flujo de trabajo y desarrollamos plataformas que optimizan
              tiempos, reducen errores y centralizan tu información.
            </p>

            <ul className="space-y-4">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-fg-muted md:text-lg">
                  <span className="mt-1 flex-none w-6 h-6 rounded-full bg-accent-gradient flex items-center justify-center">
                    <Icon name="check" className="w-3.5 h-3.5 text-fg" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
