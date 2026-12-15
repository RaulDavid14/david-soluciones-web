const backgrounds = {
  base: "bg-bg",
  surface: "bg-surface",
  // Fondo base con resplandor del color de acento
  glow: "bg-bg",
};

const widths = {
  sm: "max-w-4xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
};

/**
 * Envoltura de sección con espaciado vertical y ancho máximo uniformes.
 */
export default function Section({
  id,
  background = "base",
  width = "xl",
  className = "",
  containerClassName = "",
  children,
  ...props
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden py-24 md:py-32 ${backgrounds[background]} ${className}`}
      {...props}
    >
      {background === "glow" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-accent-from/10 via-transparent to-accent-to/10"
        />
      )}

      <div className={`relative mx-auto px-6 ${widths[width]} ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
