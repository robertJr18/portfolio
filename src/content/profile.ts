/** Datos de contacto. Cambia aquí y se actualiza en toda la web. */
export const profile = {
  name: "Robert González",
  email: "roberteloy08@gmail.com",
  /** Ciudad y teléfono que aparecen en la política de datos. */
  city: "Santa Marta, Colombia",
  phone: "+57 324 549 6795",
  /** Número con indicativo y solo dígitos (ej. "573001234567"). Vacío = no se muestra WhatsApp. */
  whatsapp: "",
  /**
   * Clave de web3forms.com para que la encuesta de /solicitar llegue sola al correo.
   * Es pública por diseño. Vacía = al terminar se ofrece enviar el resumen a mano.
   * Si la usas, agrega Web3Forms a los proveedores de src/content/privacy.ts.
   */
  formKey: "",
  github: "https://github.com/robertJr18",
  linkedin: "https://www.linkedin.com/in/robertgonzc/",
  citsUrl: "https://cits.unimagdalena.edu.co",
} as const;
