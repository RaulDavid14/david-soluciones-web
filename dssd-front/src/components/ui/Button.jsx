import { motion } from "framer-motion";

const base =
  "inline-flex items-center justify-center gap-2 font-medium text-fg rounded-control " +
  "transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-bg " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

const variants = {
  // Botón principal: degradado indigo -> cyan
  primary: "bg-accent-gradient hover:bg-accent-gradient-hover shadow-lg",
  // Botón secundario: solo borde
  secondary: "border border-line-strong hover:bg-surface-2",
  // Botón discreto: sin borde ni fondo
  ghost: "text-fg-muted hover:text-fg",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-base sm:text-lg",
};

/**
 * Botón reutilizable.
 * - Con `href` se renderiza como enlace <a>; si no, como <button>.
 * - `animated` agrega el efecto de escala al pasar el mouse.
 */
export default function Button({
  variant = "primary",
  size = "md",
  href,
  animated = true,
  fullWidth = false,
  className = "",
  type = "button",
  children,
  ...props
}) {
  const classes = [
    base,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const motionProps =
    animated && !props.disabled
      ? { whileHover: { scale: 1.04 }, whileTap: { scale: 0.97 } }
      : {};

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...props}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} className={classes} {...motionProps} {...props}>
      {children}
    </motion.button>
  );
}
