export default function Privacidad() {
  return (
    <main className="relative z-10 pt-32 pb-24 px-6 md:pt-40 md:pb-32 min-h-screen">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-accent/10 border border-accent/20 text-highlight text-[10px] font-bold tracking-normal uppercase mb-6">
            Última actualización: [Día / Mes / Año]
          </span>
          <h1 className="text-4xl md:text-5xl font-medium text-white">
            Política de Privacidad
          </h1>
        </div>

        <div className="space-y-12">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Introducción</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              La privacidad en el sector comercial inmobiliario es primordial. En upliftAI estamos comprometidos a proteger los datos personales tanto tuyos como de los leads que ingresan a tus redes. Esta Política de Privacidad describe nuestras directrices, orientadas siempre a mantener la máxima confidencialidad en el tratamiento corporativo.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Qué datos recopilamos</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base mb-4">
              En tu interacción directa hacia nuestro equipo recolectamos la siguiente información primaria de carácter profesional:
            </p>
            <ul className="list-none space-y-3 pl-2">
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Nombre de contacto o razón social de tu inmobiliaria.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Datos de contacto (número de WhatsApp oficial y/o correos electrónicos).</span>
              </li>
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Registros de ciudad, jurisdicción y de tu capacidad operativa u oficinas actuales.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Información referida a volumen comercial de tráfico e integraciones tecnológicas previas en caso de solicitar el servicio de agencia.</span>
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Cómo recopilamos los datos</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Recopilamos esta información exclusivamente mediante vías lícitas, ya sea directamente cuando completas nuestro formulario de generación de prospectos "Solicitar demo", a través de correos directos enviados por ti, o recolectando datos técnicos del sitio (métricas de Analytics limitadas) siempre que interactúes con las landing pages de nuestra propiedad.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Para qué usamos la información</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base mb-4">
              Toda la información obtenida se maneja de forma profesional con los siguientes objetivos exclusivos:
            </p>
            <ul className="list-none space-y-3 pl-2">
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Responder a tus consultas en un tiempo veloz y adecuado a la naturaleza del producto que enseñamos.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Coordinar demos online y explicarte la plataforma y el agente pre-entrenado adaptado a tí.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Proveer métricas y dar continuidad tanto al contacto comercial, como en el registro de oportunidades con base a tus requerimientos tecnológicos de CRM / agendamiento.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Mejorar nuestra propia tecnología y experiencia web.</span>
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Herramientas y proveedores externos</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Los servicios modernos de automatizaciones no funcionan aislados, usamos APIs e intermediarios certificados. Ciertos datos proporcionados podrían traficar brevemente por interfaces y protocolos de las tecnologías a las que nos enlazamos, incluyendo por ejemplo: la red de Meta Platforms (proveedora de WhatsApp Business), las herramientas productivas de Google (Drive, Chrome, Calendar), CRMs de conversacionales (Chatwoot), herramientas de IA provistas (como los grandes modelos de lenguaje) o nodos webhooks de intermediación y orquestación backend. Todo es operado con cifrado nativo acorde a cada proveedor.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Conservación y protección de los datos</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Empleamos medidas técnicas de cifrado de base de datos seguidas bajo estándares contemporáneos y actualizamos nuestros componentes constantemente. Los datos de leads recavados tras su paso por nuestro pipeline conversacional son tratados para dar viabilidad comercial al negocio, tras lo cual intentamos descartar todo log redundante.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Derechos del usuario</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Tanto usted como responsable comercial de un desarrollo inmobiliario tienen en todo momento el derecho a solicitarnos los datos recopilados por nuestras métricas directas y, por supuesto, tienen la facultad de exigir la eliminación total de la información personal de nuestras bases de prospectos o reportes analíticos de IA.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Cookies y tecnologías similares</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Nuestro entorno virtual puede emplear "Cookies" básicas (pequeños archivos técnicos guardados en su navegador) para almacenar ciertas predilecciones de diseño o para medir la recurrencia estadística a esta landing page, en aras de mantener una experiencia de sesión optimizada y amigable para el operador. Usted desde luego puede inhabilitarlas en su navegador web.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Cambios en esta política</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Cualquier cambio sobre el manejo, retención o distribución de información sobre leads o uso de IAs de terceros será notificada de manera formal actualizando siempre la versión actual de este acuerdo permanentemente hosteado en nuestro web server.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Información de contacto</h2>
            <div className="bg-white/[0.03] border border-white/5 p-6 md:p-8 rounded-[2rem] mt-4">
              <p className="text-white/70 leading-relaxed text-[15px] md:text-base mb-4">
                Si tenés preguntas sobre este documento, podés escribirnos a [email de contacto].
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <a 
                  href="mailto:[email de contacto]" 
                  className="px-6 py-3 rounded-full bg-accent/10 border border-accent/20 text-white hover:bg-highlight hover:text-primary transition-all font-semibold flex w-fit"
                >
                  [email de contacto]
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
