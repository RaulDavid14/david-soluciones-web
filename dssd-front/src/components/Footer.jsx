import { Icon } from "./ui";

const services = [
  "Evaluación y escaneo de seguridad",
  "Análisis de infraestructura y APIs",
  "Desarrollo de software a la medida",
  "Integraciones y automatización",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-bg">
      {/* Línea superior con el degradado de acento */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-fg-subtle">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src="/img/logo.png" alt="" className="w-8 h-8 object-contain" />
            <h3 className="text-fg text-lg font-semibold">David Soluciones TI</h3>
          </div>
          <p className="text-sm leading-relaxed">
            Servicios profesionales de desarrollo de software a la medida para empresas
            que requieren soluciones técnicas confiables.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-fg font-semibold">Servicios</h4>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-fg font-semibold">Contacto</h4>
          <address className="not-italic text-sm space-y-3">
            <a
              href="mailto:raul.david@davidsolucionesti.com"
              className="flex items-center gap-2 hover:text-fg transition"
            >
              <Icon name="mail" className="w-4 h-4 text-accent-hover" />
              raul.david@davidsolucionesti.com
            </a>
            <p className="flex items-center gap-2">
              <Icon name="pin" className="w-4 h-4 text-accent-hover" />
              México
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-line py-6 px-6 text-center text-sm text-fg-faint flex flex-col sm:flex-row justify-center gap-2 sm:gap-6">
        <span>© {new Date().getFullYear()} David Soluciones TI. Todos los derechos reservados.</span>
        <a href="/Aviso-privacidad-2026.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-fg transition">
          Aviso de Privacidad
        </a>
      </div>
    </footer>
  );
}
