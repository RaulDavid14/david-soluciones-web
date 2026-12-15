import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon, IconBadge } from "./ui";

export default function Modal({ isOpen, onClose, children }) {
  // Bloquea el scroll de la página y permite cerrar con la tecla Escape
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          // En móvil la modal sale desde abajo; en escritorio aparece centrada
          className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full sm:max-w-2xl max-h-[92vh] flex flex-col overflow-hidden
              rounded-t-3xl sm:rounded-3xl border border-line bg-surface
              shadow-[0_0_80px_rgba(79,70,229,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Línea superior con el degradado de acento */}
            <div className="absolute top-0 inset-x-0 h-1 bg-accent-gradient" />
            {/* Resplandor decorativo */}
            <div className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full bg-accent-from/20 blur-3xl" />

            {/* Encabezado */}
            <div className="relative flex items-start gap-4 px-6 pt-8 pb-6 sm:px-8 border-b border-line">
              <IconBadge name="mail" className="hidden sm:inline-flex flex-none" />

              <div className="flex-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-accent-hover">
                  Cotización sin compromiso
                </span>
                <h2 id="modal-title" className="mt-1 text-2xl sm:text-3xl font-semibold text-fg">
                  Cuéntame sobre tu proyecto
                </h2>
                <p className="mt-2 text-sm text-fg-subtle">
                  Completa el formulario y te contactaremos para revisar tu caso.
                </p>
              </div>

              <button
                onClick={onClose}
                aria-label="Cerrar"
                className="flex-none -mr-2 -mt-1 p-2 rounded-full text-fg-subtle hover:text-fg hover:bg-surface-2 transition"
              >
                <Icon name="close" className="w-5 h-5" />
              </button>
            </div>

            {/* Contenido */}
            <div className="relative px-6 py-6 sm:px-8 overflow-y-auto text-fg">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
