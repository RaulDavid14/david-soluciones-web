import { useState } from "react";
import { Button } from "./ui";

export default function Formulario() {
  const [nombreCompleto, setNombreCompleto] = useState("");
  const [nombreOrganizacion, setNombreOrganizacion] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [descripcionProyecto, setDescripcionProyecto] = useState("");
  const [presupuesto, setPresupuesto] = useState("");
  const [aceptaAviso, setAceptaAviso] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const opcionesPresupuesto = [
    "Menos de $10,000 MXN",
    "$10,000 - $25,000 MXN",
    "$25,000 - $50,000 MXN",
    "$50,000 - $100,000 MXN",
    "$100,000 - $250,000 MXN",
    "$250,000 - $500,000 MXN",
    "Más de $500,000 MXN",
    "Aún no lo sé / Necesito asesoría",
  ].map((texto) => ({ label: texto, value: texto }));

  const inputStyle =
    "peer w-full bg-surface-2 border border-line-strong rounded-control px-4 pt-6 pb-2 text-fg placeholder-transparent focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition";

  const labelStyle =
    "absolute left-4 top-2 text-sm text-fg-subtle transition-all duration-200 " +
    "peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-fg-faint " +
    "peer-focus:top-2 peer-focus:text-sm peer-focus:text-accent-hover " +
    "pointer-events-none";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const request = {
        nombre: nombreCompleto,
        nombre_organizacion: nombreOrganizacion,
        telefono: telefono,
        email: email,
        descripcion_proyecto: descripcionProyecto,
        presupuesto: presupuesto,
        acepta_aviso: aceptaAviso,
      };

      const response = await fetch("https://davidsoluciones.pythonanywhere.com/solicitud", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error("Error al enviar el formulario");
      }

      setSuccess(true);

      setNombreCompleto("");
      setNombreOrganizacion("");
      setTelefono("");
      setEmail("");
      setDescripcionProyecto("");
      setPresupuesto("");
    } catch (err) {
      setError(err.message || "Ocurrió un error al enviar el formulario.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-fg-muted">
      <div className="relative">
        <input
          type="text"
          value={nombreCompleto}
          onChange={(e) => setNombreCompleto(e.target.value)}
          required
          placeholder=" "
          className={inputStyle}
        />
        <label className={labelStyle}>Nombre completo</label>
      </div>

      <div className="relative">
        <input
          type="text"
          value={nombreOrganizacion}
          onChange={(e) => setNombreOrganizacion(e.target.value)}
          placeholder=" "
          className={inputStyle}
        />
        <label className={labelStyle}>Nombre de la organización o empresa</label>
        <p className="mt-1.5 px-1 text-xs text-fg-faint">
          Empresa, negocio o institución para la que es el proyecto. Si es un proyecto
          personal, puedes dejarlo vacío.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="relative">
          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder=" "
            className={inputStyle}
          />
          <label className={labelStyle}>Teléfono</label>
        </div>

        <div className="relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder=" "
            className={inputStyle}
          />
          <label className={labelStyle}>Email</label>
        </div>
      </div>

      <div className="relative">
        <textarea
          value={descripcionProyecto}
          onChange={(e) => setDescripcionProyecto(e.target.value)}
          required
          rows="4"
          placeholder=" "
          className={`${inputStyle} resize-none`}
        />
        <label className={labelStyle}>Descripción del proyecto</label>
      </div>

      <div className="relative">
        <select
          value={presupuesto}
          onChange={(e) => setPresupuesto(e.target.value)}
          required
          className={`${inputStyle} appearance-none`}
        >
          <option value="" className="bg-surface">
            Selecciona un presupuesto
          </option>

          {opcionesPresupuesto.map((opcion) => (
            <option
              key={opcion.value}
              value={opcion.value}
              className="bg-surface"
            >
              {opcion.label}
            </option>
          ))}
        </select>
        <label className={labelStyle}>Presupuesto estimado</label>
      </div>
       <div className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={aceptaAviso}
          onChange={(e) => setAceptaAviso(e.target.checked)}
          className="mt-1 accent-accent"
          required
        />
        <label>
          Acepto el{" "}
          <a
            href="/Aviso-privacidad-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-hover underline hover:text-fg"
          >
            Aviso de Privacidad
          </a>
        </label>
      </div>

      <Button type="submit" size="lg" fullWidth disabled={loading} animated={false} className="mt-2">
        {loading ? "Enviando..." : "Enviar solicitud"}
      </Button>

      {success && (
        <p className="text-success text-sm mt-2">
          Mensaje enviado correctamente
        </p>
      )}

      {error && <p className="text-danger text-sm mt-2">{error}</p>}
    </form>
  );
}