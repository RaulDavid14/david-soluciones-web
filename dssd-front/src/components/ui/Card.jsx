const variants = {
  // Tarjeta estándar sobre fondo oscuro
  default: "bg-surface border border-line",
  // Tarjeta destacada con degradado sutil
  featured:
    "bg-gradient-to-br from-surface-2 via-surface to-bg border border-line-strong",
  // Sin borde (para fondos de sección más claros)
  plain: "bg-bg",
};

const paddings = {
  sm: "p-6",
  md: "p-8",
  lg: "p-12",
};

/**
 * Contenedor de tarjeta.
 * - `interactive` resalta el borde al pasar el mouse.
 * - `as` permite cambiar la etiqueta (div, article, li...).
 */
export default function Card({
  variant = "default",
  padding = "md",
  interactive = false,
  as: Tag = "div",
  className = "",
  children,
  ...props
}) {
  const classes = [
    "rounded-card transition",
    variants[variant],
    paddings[padding],
    interactive && "hover:border-line-strong",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  );
}
