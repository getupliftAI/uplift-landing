export default function Terminos() {
  return (
    <main className="relative z-10 pt-32 pb-24 px-6 md:pt-40 md:pb-32 min-h-screen">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-accent/10 border border-accent/20 text-highlight text-[10px] font-bold tracking-normal uppercase mb-6">
            Última actualización: [Día / Mes / Año]
          </span>
          <h1 className="text-4xl md:text-5xl font-medium text-white">
            Términos y Condiciones
          </h1>
        </div>

        <div className="space-y-12">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Introducción</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Bienvenido a upliftAI. Al acceder y utilizar este sitio web, proporcionado como un espacio de información corporativa y comercial, usted acepta cumplir con los términos y condiciones aquí detallados. Nos reservamos el derecho de modificar estos términos en cualquier momento, de acuerdo con las necesidades técnicas y comerciales de nuestros servicios.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Aceptación de los términos</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              El uso continuo de este sitio web y el envío de información a través de formularios o solicitudes de contacto implica su total aceptación y conformidad con estos Términos y Condiciones y con nuestra Política de Privacidad. Si usted no está de acuerdo con alguna parte, por favor suspenda el uso de forma inmediata.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Descripción general de los servicios</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              upliftAI ofrece soluciones de automatización basadas en Inteligencia Artificial dirigidas específicamente al sector inmobiliario. Nuestro objetivo es optimizar y asistir en la comunicación comercial. A través de este sitio, usted podrá informarse sobre la naturaleza de nuestra tecnología, visualizar integraciones de herramientas (como WhatsApp, Chatwoot, Google Sheets, Google Calendar, motores GPT) y solicitar una demostración o contacto comercial.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Uso permitido del sitio web</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base mb-4">
              Usted se compromete a usar el sitio web y sus componentes de contacto (como los botones de WhatsApp o solicitar demo) de forma legal y legítima, exclusivamente con ánimos comerciales o informativos. Queda estrictamente prohibido:
            </p>
            <ul className="list-none space-y-3 pl-2">
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Intentar infiltrarse o alterar la arquitectura y animaciones de la plataforma.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Brindar información falsa a la hora de requerir servicios o demos.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-highlight font-bold">•</span>
                <span className="text-white/60 text-[15px] md:text-base">Replicar o hacer ingeniería inversa de nuestra solución publicitaria y nuestros flujos presentados.</span>
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Formularios, solicitudes de demo y contacto</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Al llenar los formularios de solicitud de nuestra landing page (incluyendo datos como Inmobiliaria, Nombre, Ciudad y Teléfono WhatsApp), usted asume la responsabilidad de que la información sea veraz. upliftAI se reserva el derecho de rechazar solicitudes de demostración si considera que el contacto no pertenece a una inmobiliaria legítima o la información provista es sospechosa.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Propiedad intelectual</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Todos los elementos visuales, estructura, el diseño de la interfaz (UI), logotipos, isotipos y textos de presentación pertenecen a upliftAI o a sus legítimos licenciantes. El simple uso del sitio web no otorga ningún derecho de marca ni autorización para replicar su estética visual, su branding oscuro ni su enfoque comunicativo bajo otra entidad.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Limitación de responsabilidad</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              La plataforma se ofrece "tal cual" y en la medida que se halle disponible. Entendemos y dejamos explícito que no brindamos ninguna garantía de aumento irrestricto de ventas sin un buen seguimiento humano complementario. En la máxima extensión permitida por la ley aplicable, upliftAI no se hace responsable por pérdidas de leads generadas por cortes de plataformas de mensajería externa.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Enlaces a terceros e integraciones externas</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Este sitio nombra y depende funcionalmente de servicios brindados por proveedores externos (como "Meta", "Google Workspace", "OpenAI" o plataformas "CRM"). Nos integramos a dichos servicios operando bajo sus propias condiciones y pautas normativas; upliftAI no asume representaciones formales por fallos subyacentes provenientes de estas herramientas a terceros.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Modificaciones de los términos</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              upliftAI se reserva el derecho de modificar estos términos de uso sin previo aviso. En nuestro caso de efectuar un cambio drástico en las regulaciones de la prestación de servicio mediante Inteligencia Artificial, las versiones en esta URL siempre reflejarán la normativa activa de protección a nuestros usuarios e interesados comerciales.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Legislación aplicable y jurisdicción</h2>
            <p className="text-white/60 leading-relaxed text-[15px] md:text-base">
              Estos términos y condiciones se rigen e interpretan de acuerdo con las leyes de la jurisdicción local de nuestro registro: [Provincia / País]. Para toda controversia las partes se someten a la competencia de dichos tribunales frente a cualquier potencial disputa.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">11. Información de contacto</h2>
            <div className="bg-white/[0.03] border border-white/5 p-6 md:p-8 rounded-[2rem] mt-4">
              <p className="text-white/70 leading-relaxed text-[15px] md:text-base mb-4">
                Si tenés preguntas sobre este documento, dudas técnicas o consideraciones sobre tu servicio, podés escribirnos a nuestro canal comercial.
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
