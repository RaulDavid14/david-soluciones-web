import { motion } from "framer-motion";
import { Section, SectionHeader, Card, Icon, IconBadge } from "../components/ui";

const idealFor = [
  "Necesitan un sistema diseñado específicamente para su modelo de negocio",
  "Buscan automatizar procesos internos y reducir trabajo manual",
  "Requieren integrar múltiples plataformas o APIs en una sola solución",
  "Están creciendo y su software actual ya no es suficiente",
  "Quieren una solución escalable que evolucione con su empresa",
];

const scenarios = [
  { icon: "search", title: "Ya tienes un sistema", desc: "Lo escaneamos, analizamos riesgos y te mostramos dónde está el problema." },
  { icon: "lightbulb", title: "Tienes una idea", desc: "Diseñamos la arquitectura y el alcance antes de que gastes dinero." },
  { icon: "wrench", title: "Tu sistema falla", desc: "Detectamos si se corrige o si conviene reconstruirlo." },
];

const nextSteps = [
  { step: "01", title: "Recibimos tu información", desc: "Revisamos tu sistema o requerimiento técnico." },
  { step: "02", title: "Lo analizamos", desc: "Un especialista valida riesgos, alcance y complejidad." },
  { step: "03", title: "Te damos un diagnóstico", desc: "Propuesta, reporte de seguridad o recomendación técnica." },
  { step: "04", title: "Tú decides", desc: "Sin ventas agresivas. Solo datos para decidir." },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

export default function QualificationSection() {
  return (
    <Section id="process" background="glow">
      <SectionHeader
        eyebrow="Proceso"
        title="Tu camino hacia la solución"
        description="Más que un proveedor, somos tu socio técnico que entiende tus necesidades."
      />

      {/* Para quién es */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-28">
        <motion.div {...fadeUp(0.1)} className="lg:col-span-3">
          <Card className="h-full">
            <h3 className="text-2xl font-semibold text-fg mb-6">Ideal para empresas que…</h3>
            <ul className="space-y-4">
              {idealFor.map((t) => (
                <li key={t} className="flex items-start gap-3 text-fg-muted text-lg">
                  <Icon name="check" className="mt-1 flex-none w-5 h-5 text-accent-hover" strokeWidth={2.5} />
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>

        <motion.div {...fadeUp(0.25)} className="lg:col-span-2">
          <Card variant="featured" className="h-full flex flex-col justify-center">
            <p className="text-xl text-fg-muted leading-relaxed">
              Este servicio está enfocado en crear{" "}
              <span className="text-accent-gradient font-semibold">software a la medida de tu operación</span>,
              alineado con tus procesos, objetivos y crecimiento.
            </p>
            <p className="text-fg-subtle mt-6">
              Analizamos tu modelo de negocio, diseñamos la arquitectura adecuada y
              desarrollamos una solución sólida, segura y preparada para escalar.
            </p>
          </Card>
        </motion.div>
      </div>

      {/* Escenarios */}
      <SectionHeader
        as="h3"
        title="¿Cómo sabemos qué necesitas?"
        description="No todos los proyectos requieren lo mismo. Evaluamos tu situación para brindarte lo justo y necesario."
        className="mb-12"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-28">
        {scenarios.map((s, i) => (
          <motion.div key={s.title} {...fadeUp(i * 0.15)}>
            <Card interactive className="h-full">
              <IconBadge name={s.icon} className="mb-5" />
              <p className="text-fg text-xl font-semibold mb-2">{s.title}</p>
              <p className="text-fg-subtle">{s.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Línea de tiempo: qué sucede después */}
      <SectionHeader as="h3" title="¿Qué sucede después de enviar tu solicitud?" className="mb-12" />
      <ol className="relative grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
        {/* Línea que conecta los pasos (horizontal en escritorio, vertical en móvil) */}
        <div className="absolute hidden md:block top-6 left-6 right-6 h-px bg-gradient-to-r from-accent-from via-accent-to to-transparent" />
        <div className="absolute md:hidden top-6 bottom-6 left-6 w-px bg-gradient-to-b from-accent-from via-accent-to to-transparent" />

        {nextSteps.map((s, i) => (
          <motion.li key={s.step} {...fadeUp(i * 0.12)} className="relative pl-20 md:pl-0">
            <span className="absolute left-0 top-0 md:static flex items-center justify-center w-12 h-12 rounded-full bg-bg border border-accent text-accent-hover font-bold">
              {s.step}
            </span>
            <h4 className="text-xl font-semibold text-fg md:mt-6 mb-2">{s.title}</h4>
            <p className="text-fg-subtle">{s.desc}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
