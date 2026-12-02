import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contacto() {
  const formRef = useRef(null);
  const [enviando, setEnviando] = useState(false);
  const [estadoEnvio, setEstadoEnvio] = useState(null);

  const manejarEnvio = (e) => {
    e.preventDefault();
    setEnviando(true);
    setEstadoEnvio(null);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )
      .then(() => {
        setEstadoEnvio({
          tipo: "success",
          texto: "Mensaje enviado correctamente. ¡Gracias por escribirme!",
        });
        formRef.current.reset();
      })
      .catch(() => {
        setEstadoEnvio({
          tipo: "danger",
          texto: "Ocurrió un error al enviar el mensaje. Inténtalo de nuevo.",
        });
      })
      .finally(() => {
        setEnviando(false);
      });
  };

  return (
    <section id="contacto" className="py-5">
      <div className="container">
        <h2 className="mb-4">Contacto</h2>

        <form ref={formRef} onSubmit={manejarEnvio}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Nombre
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Correo electrónico
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="mensaje" className="form-label">
              Mensaje
            </label>
            <textarea
              className="form-control"
              id="mensaje"
              name="mensaje"
              rows="4"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={enviando}
          >
            {enviando ? "Enviando..." : "Enviar mensaje"}
          </button>
        </form>

        {estadoEnvio && (
          <div className={`alert alert-${estadoEnvio.tipo} mt-3`} role="alert">
            {estadoEnvio.texto}
          </div>
        )}
      </div>
    </section>
  );
}

export default Contacto;