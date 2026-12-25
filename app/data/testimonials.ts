export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

// TODO: reemplazar por testimonios reales de clientes, con su autorización.
// Mientras el arreglo esté vacío, la sección no se muestra en el sitio.
export const testimonials: Testimonial[] = [];
