import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Section, SectionHeader, Card, Icon, IconBadge } from "../components/ui";

import "swiper/css";
import "swiper/css/pagination";

const situations = [
  {
    icon: "shield",
    title: "Evaluación de seguridad",
    text: "Análisis técnico de servidores, aplicaciones y APIs para conocer su estado real antes de auditorías o procesos críticos.",
  },
  {
    icon: "code",
    title: "Software a la medida",
    text: "Diseño y desarrollo de sistemas internos, plataformas y herramientas construidas específicamente para tu operación.",
  },
  {
    icon: "plug",
    title: "Integraciones y automatización",
    text: "Conexión de servicios, APIs y procesos para reducir tareas manuales y mejorar la eficiencia operativa.",
  },
  {
    icon: "server",
    title: "Revisión de infraestructura",
    text: "Evaluación de arquitectura, configuraciones y buenas prácticas en entornos productivos.",
  },
  {
    icon: "trending",
    title: "Crecimiento y escalabilidad",
    text: "Acompañamiento técnico cuando la tecnología existente deja de escalar con el negocio.",
  },
  {
    icon: "rocket",
    title: "Proyectos desde cero",
    text: "Construcción de soluciones desde la planeación hasta la puesta en producción.",
  },
];

// Flecha sutil: invisible hasta que el mouse entra al carrusel (solo escritorio)
const arrowClass =
  "absolute top-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center " +
  "w-11 h-11 rounded-full border border-line-strong bg-surface/80 backdrop-blur text-fg-muted " +
  "opacity-0 group-hover/carousel:opacity-100 transition duration-300 " +
  "hover:text-fg hover:border-accent hover:bg-surface-2 " +
  "[&.swiper-button-disabled]:opacity-0";

export default function Situations() {
  return (
    <Section width="xl">
      <SectionHeader
        eyebrow="Cómo ayudamos"
        title="¿Cómo podemos ayudarte?"
        description="En David Soluciones TI colaboramos con empresas que requieren soporte técnico especializado, ya sea para fortalecer su seguridad o construir software alineado a su operación real."
      />

      <div className="relative group/carousel">
      <button className={`situations-prev -left-5 ${arrowClass}`} aria-label="Anterior">
        <Icon name="arrow" className="w-5 h-5 rotate-180" />
      </button>
      <button className={`situations-next -right-5 ${arrowClass}`} aria-label="Siguiente">
        <Icon name="arrow" className="w-5 h-5" />
      </button>

      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        navigation={{ prevEl: ".situations-prev", nextEl: ".situations-next" }}
        autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        loop
        spaceBetween={24}
        slidesPerView={1.1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="!pb-14"
      >
        {situations.map((s) => (
          <SwiperSlide key={s.title} className="!h-auto">
            <Card interactive className="h-full group">
              <IconBadge name={s.icon} className="mb-6 transition group-hover:scale-110" />
              <h3 className="text-xl md:text-2xl font-semibold text-fg mb-3">{s.title}</h3>
              <p className="text-fg-subtle leading-relaxed">{s.text}</p>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
      </div>
    </Section>
  );
}
