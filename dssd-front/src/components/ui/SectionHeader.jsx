import { motion } from "framer-motion";

/**
 * Encabezado de sección: etiqueta opcional, título y descripción.
 * Aparece con animación al entrar en pantalla.
 */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  as: Heading = "h2",
  className = "",
}) {
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`flex flex-col max-w-3xl mb-16 ${alignment} ${className}`}
    >
      {eyebrow && (
        <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </span>
      )}

      <Heading className="text-4xl md:text-5xl font-semibold text-fg mb-6 text-balance">
        {title}
      </Heading>

      {description && (
        <p className="text-lg md:text-xl text-fg-subtle leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
