import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight } from 'lucide-react';

export type InfoType = 'faq' | 'privacy' | 'terms' | 'shipping';

interface Section {
  heading: string;
  body: string | string[];
}

interface InfoModalProps {
  type: InfoType | null;
  onClose: () => void;
}

const data: Record<InfoType, { title: string; subtitle: string; accentColor: string; sections: Section[] }> = {
  faq: {
    title: 'Preguntas Frecuentes',
    subtitle: 'Todo lo que necesitas saber sobre AlfaWear',
    accentColor: '#FF0000',
    sections: [
      {
        heading: '¿Cómo realizo un pedido?',
        body: 'Navega por nuestro catálogo, agrega productos al carrito y sigue el proceso de checkout: elige envío, ingresa datos de pago y confirma. Recibirás un número de orden de confirmación inmediata.',
      },
      {
        heading: '¿Cuáles son los métodos de pago?',
        body: [
          'Tarjeta de crédito o débito (Visa, Mastercard)',
          'Billetera digital (PayPal, MercadoPago)',
          'Pago contra entrega en efectivo',
        ],
      },
      {
        heading: '¿Cuánto tarda la entrega?',
        body: [
          'Retiro en tienda: disponible el mismo día (Lun–Sáb 8am–6pm)',
          'Envío a domicilio: 2 a 5 días hábiles según tu zona',
        ],
      },
      {
        heading: '¿Puedo devolver o cambiar un producto?',
        body: 'Sí, aceptamos devoluciones dentro de los 7 días posteriores a la entrega, siempre que el producto esté en estado original con etiquetas intactas. Para suplementos, solo aceptamos cambios por producto defectuoso.',
      },
      {
        heading: '¿Cómo rastreo mi pedido?',
        body: 'Escríbenos por WhatsApp al +503 7366 3177 con tu número de orden y te informamos el estado actualizado de tu entrega en tiempo real.',
      },
      {
        heading: '¿Los productos tienen garantía?',
        body: 'Toda la ropa y accesorios tienen garantía de 30 días por defectos de fabricación. Los suplementos cuentan con garantía de calidad del fabricante.',
      },
    ],
  },

  privacy: {
    title: 'Política de Privacidad',
    subtitle: 'Vigente desde enero de 2026 · El Salvador',
    accentColor: '#7B61FF',
    sections: [
      {
        heading: 'Información que recopilamos',
        body: 'Al comprar o crear una cuenta recopilamos: nombre completo, correo electrónico, dirección de entrega e historial de pedidos. Los datos de pago son procesados de forma segura por terceros certificados. No almacenamos números de tarjeta completos.',
      },
      {
        heading: 'Uso de la información',
        body: [
          'Procesar y gestionar tus pedidos',
          'Enviarte confirmaciones y actualizaciones de estado',
          'Mejorar nuestros productos y servicios',
          'Cumplir obligaciones legales y fiscales de El Salvador',
        ],
      },
      {
        heading: 'Protección de datos',
        body: 'Implementamos cifrado SSL de 256 bits en todas las transacciones. Tus datos personales nunca son vendidos, alquilados ni compartidos con terceros con fines comerciales.',
      },
      {
        heading: 'Tus derechos',
        body: [
          'Acceder a la información que tenemos sobre ti',
          'Solicitar la corrección de datos incorrectos',
          'Solicitar la eliminación de tu cuenta y datos',
          'Oponerte al uso de tus datos con fines de marketing',
        ],
      },
      {
        heading: 'Contacto',
        body: 'Para cualquier consulta sobre privacidad escríbenos a contacto@alfawear.com o por WhatsApp al +503 7366 3177. Respondemos en un máximo de 48 horas hábiles.',
      },
    ],
  },

  terms: {
    title: 'Términos de Servicio',
    subtitle: 'Al usar AlfaWear aceptas estos términos en su totalidad',
    accentColor: '#00C896',
    sections: [
      {
        heading: 'Uso del sitio',
        body: 'Este sitio es operado por AlfaWear El Salvador. Su uso para actividades ilícitas, fraudulentas o que dañen nuestra reputación está estrictamente prohibido y puede resultar en la suspensión inmediata de la cuenta.',
      },
      {
        heading: 'Compras y pagos',
        body: 'Todos los precios se muestran en dólares estadounidenses (USD). AlfaWear se reserva el derecho de rechazar pedidos en caso de error en el precio, fraude detectado o falta de disponibilidad del producto.',
      },
      {
        heading: 'Disponibilidad de productos',
        body: 'El stock es limitado y se actualiza en tiempo real. Si un producto no está disponible tras confirmar tu pedido, te contactaremos para ofrecerte reembolso completo o producto alternativo.',
      },
      {
        heading: 'Propiedad intelectual',
        body: 'Todo el contenido del sitio — imágenes, textos, logotipos y diseños — es propiedad exclusiva de AlfaWear y está protegido por las leyes de propiedad intelectual de El Salvador.',
      },
      {
        heading: 'Limitación de responsabilidad',
        body: 'AlfaWear no se hace responsable por daños indirectos o consecuentes derivados del uso del sitio. Nuestra responsabilidad máxima se limita al valor del pedido realizado.',
      },
      {
        heading: 'Modificaciones',
        body: 'Nos reservamos el derecho de actualizar estos términos en cualquier momento. Los cambios entran en vigor inmediatamente tras su publicación. El uso continuo del sitio implica aceptación.',
      },
    ],
  },

  shipping: {
    title: 'Envíos y Devoluciones',
    subtitle: 'Entregamos en todo El Salvador',
    accentColor: '#FF6B00',
    sections: [
      {
        heading: 'Métodos de envío',
        body: [
          'Retiro en tienda — Gratis. Disponible Lun–Sáb 8am–6pm',
          'Envío a domicilio — $5.00 USD vía PedidosYa, Rappi, Uber Eats o Glovo',
        ],
      },
      {
        heading: 'Tiempos de entrega',
        body: 'El retiro en tienda está disponible el mismo día tras confirmar el pedido. Para envíos a domicilio, el tiempo estimado es de 2 a 5 días hábiles según la zona y el servicio de delivery seleccionado.',
      },
      {
        heading: 'Política de devoluciones',
        body: 'Aceptamos devoluciones dentro de los 7 días calendario posteriores a la entrega. Condiciones: (1) Producto en estado original, sin usar, con etiquetas. (2) Presentar número de orden. (3) Suplementos: solo cambios por producto defectuoso.',
      },
      {
        heading: 'Proceso de cambio',
        body: [
          'Contáctanos por WhatsApp (+503 7366 3177) con tu número de orden',
          'Confirmamos disponibilidad del producto de reemplazo',
          'Coordinas la devolución en tienda o vía delivery',
          'El envío del reemplazo es sin costo si el cambio es por defecto del producto',
        ],
      },
      {
        heading: 'Reembolsos',
        body: 'Se procesan en 5 a 10 días hábiles según tu banco o método de pago. Para pagos en efectivo, el reembolso se realiza directamente en tienda previa presentación del comprobante.',
      },
    ],
  },
};

export function InfoModal({ type, onClose }: InfoModalProps) {
  return (
    <AnimatePresence>
      {type && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 z-[70] backdrop-blur-sm"
          />

          {/* Bottom sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'tween', duration: 0.32, ease: 'easeOut' }}
            className="fixed inset-x-0 bottom-0 z-[70] flex flex-col rounded-t-3xl overflow-hidden"
            style={{
              maxHeight: '88vh',
              background: '#141414',
              borderTop: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            {/* Header */}
            <div
              className="flex items-start justify-between px-5 pt-3 pb-4 flex-shrink-0"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-1 h-8 rounded-full flex-shrink-0"
                  style={{ background: data[type].accentColor }}
                />
                <div>
                  <h2
                    className="text-white uppercase leading-tight"
                    style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '1.1rem', letterSpacing: '0.03em' }}
                  >
                    {data[type].title}
                  </h2>
                  <p
                    className="text-white/35 mt-0.5"
                    style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.72rem' }}
                  >
                    {data[type].subtitle}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all flex-shrink-0 ml-3"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5" style={{ scrollbarWidth: 'none' }}>
              {data[type].sections.map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.04 }}
                  className="rounded-xl p-4"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <ChevronRight size={13} style={{ color: data[type].accentColor, flexShrink: 0 }} />
                    <p
                      className="text-white uppercase leading-tight"
                      style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: '0.78rem', letterSpacing: '0.04em' }}
                    >
                      {section.heading}
                    </p>
                  </div>

                  {Array.isArray(section.body) ? (
                    <ul className="space-y-1.5 pl-5">
                      {section.body.map((item, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <div
                            className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0"
                            style={{ background: data[type].accentColor }}
                          />
                          <span
                            className="text-white/55 leading-relaxed"
                            style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.8rem', lineHeight: 1.6 }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p
                      className="text-white/55 leading-relaxed pl-5"
                      style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.8rem', lineHeight: 1.65 }}
                    >
                      {section.body}
                    </p>
                  )}
                </motion.div>
              ))}

              {/* Bottom padding */}
              <div className="h-4" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
