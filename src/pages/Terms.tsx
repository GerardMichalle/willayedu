import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react'
import Container from '../components/Container'
import Footer from '../layouts/Footer'
import Logo from '../components/Logo'

export default function Terms() {
  return (
    <div className="flex min-h-screen flex-col bg-warm">
      <header className="border-b border-line bg-white/90 backdrop-blur-md">
        <Container className="flex h-20 items-center justify-between py-4 lg:h-24">
          <a href="/" className="flex items-center" aria-label="Willay Edu, volver al inicio">
            <Logo className="h-9 w-9 lg:h-10 lg:w-10" withWordmark />
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-2 text-base font-medium text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            Volver al inicio
          </a>
        </Container>
      </header>

      <main className="flex-1 py-16 sm:py-20">
        <Container className="max-w-4xl">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-2.5 text-brand">
              <ShieldCheck className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em]">Información legal</span>
            </div>

            <h1 className="mt-6 text-4xl font-medium leading-tight text-ink sm:text-5xl">
              Términos y condiciones
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Willay es una plataforma que las instituciones educativas contratan para gestionar su
              asistencia y su comunicación: si eres estudiante, docente o apoderado, tu cuenta la
              crea tu institución. Además, cualquier persona puede crear gratis una cuenta personal
              para estudiar en Willay Academy, la sección de cursos de Willay, que ofrece cursos
              gratuitos y de pago.
            </p>

            <div className="mt-10 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
              <div className="flex gap-3">
                <FileText className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
                <div className="text-sm leading-relaxed text-ink-soft">
                  <p className="font-medium text-ink">Información del proveedor</p>
                  <p className="mt-1">
                    Willay es un servicio con atención en Lima, Perú. Contacto:{' '}
                    <a href="mailto:willaysoporte@gmail.com" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                      willaysoporte@gmail.com
                    </a>
                  </p>
                  <p className="mt-2 text-ink-faint">Última actualización: 24 de diciembre de 2026</p>
                </div>
              </div>
            </div>

            <article className="mt-10 select-text space-y-9 text-[15px] leading-7 text-ink-soft sm:text-base">
              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">1. Quién ofrece el servicio</h2>
                <p className="mt-3">
                  Willay es un servicio con atención en Lima, Perú. Es un sistema
                  para instituciones educativas (control de asistencia por tarjeta RFID o código
                  QR, comunicados y reportes y, como módulos opcionales, notas y libretas,
                  conducta y convivencia), contratado por cada institución para su uso interno.
                  Estos Términos rigen el uso del sitio web y de la aplicación móvil Willay para
                  Android por parte del personal de la institución, docentes, estudiantes y
                  apoderados; el de Willay Academy, nuestra sección de cursos en línea, por
                  parte de cualquier persona que cree una cuenta personal; y el de Willay Editor,
                  nuestro editor de PDF, por parte de cualquier persona.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">2. Cuentas de usuario</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Las cuentas de una institución las crea la institución (o un administrador autorizado por esta).</li>
                  <li>Cualquier persona puede crear una cuenta personal de Willay Academy con su nombre, su correo y una contraseña. Debe usar datos verdaderos y, si tiene menos de 14 años, contar con el permiso de su madre, padre o tutor.</li>
                  <li>Para entrar a los cursos, quien crea una cuenta personal debe confirmar que el correo es suyo con un código de 6 dígitos que le enviamos. Si un correo no se confirma, otra persona puede registrarlo y la cuenta sin confirmar se descarta.</li>
                  <li>Una cuenta personal solo da acceso a Willay Academy, nunca a la información de una institución.</li>
                  <li>
                    Puedes eliminar tu cuenta personal cuando quieras desde Willay Academy (menú de tu cuenta,
                    <em> Eliminar mi cuenta</em>) o como se explica en{' '}
                    <a href="https://willay.app/legal/eliminar-cuenta" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                      Eliminar mi cuenta
                    </a>.
                  </li>
                  <li>Cada usuario es responsable de mantener la confidencialidad de su contraseña y de toda actividad realizada desde su cuenta.</li>
                  <li>Un estudiante menor de edad accede a la plataforma únicamente con el conocimiento y autorización de su padre, madre o apoderado, otorgada a la institución al momento de la matrícula.</li>
                  <li>La institución puede solicitar la suspensión o eliminación de una cuenta en cualquier momento (por ejemplo, al retirarse un estudiante o egresar un docente).</li>
                  <li>Podemos suspender o eliminar una cuenta personal que incumpla estos Términos (por ejemplo, cuentas falsas o creadas en masa).</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">3. Uso aceptable</h2>
                <p className="mt-3">Al usar Willay, te comprometes a:</p>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Usar la plataforma únicamente para los fines de gestión educativa para los que fue provista o, en Willay Academy, para aprender.</li>
                  <li>No intentar acceder a información de otros estudiantes, familias o instituciones distintos a los que tu rol permite ver.</li>
                  <li>No compartir tu credencial de acceso (usuario/contraseña) con terceros.</li>
                  <li>No usar el escáner de QR ni ninguna función de la app para registrar asistencia falsa o suplantar a otro estudiante.</li>
                  <li>
                    Reportar de inmediato cualquier uso indebido o vulnerabilidad detectada,
                    escribiendo a{' '}
                    <a href="mailto:willaysoporte@gmail.com" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                      willaysoporte@gmail.com
                    </a>.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">4. Willay Academy</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Willay Academy ofrece cursos gratuitos y cursos de pago. Antes de pagar siempre ves el precio, en soles (S/) y en dólares (US$), y nunca se cobra nada sin que lo aceptes expresamente.</li>
                  <li>Los cursos de pago se compran solo en el sitio web, no dentro de la app Android. Se paga con Yape, Plin o PayPal y después la persona registra el número de operación (o el ID de la transacción de PayPal) y su nombre, y Willay verifica el pago de forma manual antes de activar el curso. Esa revisión puede tardar y, si el pago no se puede verificar, se rechaza y se avisa por correo.</li>
                  <li>El pago es único por el curso completo: no hay renovaciones ni cobros automáticos. El acceso no tiene fecha de vencimiento y se mantiene mientras tu cuenta exista.</li>
                  <li>Willay no recibe ni guarda los datos de tu tarjeta ni las claves de Yape, Plin o PayPal: el pago se hace en esos servicios.</li>
                  <li>El certificado de un curso es un reconocimiento de Willay a tu avance. No es un título oficial ni está avalado por el Ministerio de Educación.</li>
                  <li>Microsoft Excel es una marca registrada de Microsoft Corporation y Python es una marca de la Python Software Foundation. Willay Academy no está afiliada, patrocinada ni respaldada por ellas: sus cursos enseñan a usar esos programas.</li>
                  <li>El contenido de los cursos (textos, ejercicios y datos de práctica) es de Willay. Puedes usarlo para aprender, pero no copiarlo ni redistribuirlo.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">5. Willay Editor</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Willay Editor (editor.willayedu.com) es un editor de PDF que se puede usar gratis y sin cuenta. El plan gratis incluye 5 documentos al mes sin marca; después sigue funcionando y los documentos nuevos llevan una marca de agua de Willay.</li>
                  <li>El plan de pago Plus quita la marca de agua y el límite de documentos. Antes de pagar siempre ves el precio en soles (S/) y cuánto dura el plan.</li>
                  <li>El plan Plus se paga por adelantado, por un mes o por un año. No hay renovaciones ni cobros automáticos: al vencer, el editor vuelve al plan gratis.</li>
                  <li>Cuando confirmamos el pago, te enviamos un enlace que activa el plan en tu equipo. El enlace es personal: no lo compartas ni lo publiques.</li>
                  <li>El código del editor se ofrece con licencia AGPL-3.0, que obliga a quien lo use en otro servicio a publicar también el suyo. Esa licencia no incluye el nombre Willay, su logotipo ni el personaje Max: no se pueden usar en otro producto ni para hacerse pasar por Willay.</li>
                  <li>Eres responsable de tener derecho a modificar los documentos que edites y de no usar el editor para falsificarlos.</li>
                </ul>
              </section>

              <section id="devoluciones">
                <h2 className="text-xl font-medium text-ink sm:text-2xl">6. Cambios y devoluciones</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Puedes pedir la devolución del plan Plus de Willay Editor, mensual o anual, dentro de los 7 días calendario siguientes al pago. Te devolvemos el monto completo y el plan se desactiva.</li>
                  <li>
                    Para pedirla, escribe a{' '}
                    <a href="mailto:willaysoporte@gmail.com" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                      willaysoporte@gmail.com
                    </a>{' '}
                    con tu nombre y el número de operación de tu pago.
                  </li>
                  <li>Si cambias del plan mensual al anual antes de que venza, los días que te quedaban se suman al plan nuevo.</li>
                  <li>Nada de esto limita los derechos que te reconoce el Código de Protección y Defensa del Consumidor.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">7. Permisos de la aplicación móvil</h2>
                <p className="mt-3">
                  La app Android solicita los siguientes permisos, cada uno con un propósito
                  específico y sin uso alternativo:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li><strong className="text-ink">Cámara:</strong> exclusivamente para escanear el código QR de una credencial y registrar una entrada/salida.</li>
                  <li><strong className="text-ink">Notificaciones:</strong> para avisos de asistencia y comunicados de la institución, si el usuario decide activarlas.</li>
                  <li><strong className="text-ink">Internet:</strong> para comunicarse con el sistema de la institución y con Willay Academy.</li>
                </ul>
                <p className="mt-3">
                  Ningún permiso se usa para publicidad, rastreo entre apps, ni se vende a
                  terceros. Ver el detalle completo en nuestra{' '}
                  <a href="/politica-de-privacidad" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                    Política de Privacidad
                  </a>.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">8. Disponibilidad del servicio</h2>
                <p className="mt-3">
                  Hacemos nuestro mejor esfuerzo para mantener la plataforma disponible, pero no
                  garantizamos un funcionamiento ininterrumpido. La app móvil está diseñada para
                  conservar localmente una lectura de asistencia que no pudo enviarse por falta de
                  conexión, y sincronizarla automáticamente en cuanto la conexión se restablece.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">9. Propiedad del contenido</h2>
                <p className="mt-3">
                  Los datos académicos y de asistencia que se registran en la plataforma
                  pertenecen a la institución que los generó, en su calidad de titular del banco
                  de datos personales correspondiente. El avance de una cuenta personal en los
                  cursos es de esa persona, y se borra junto con su cuenta. Willay conserva la
                  propiedad del software, marca y diseño de la plataforma.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">10. Limitación de responsabilidad</h2>
                <p className="mt-3">
                  Willay es una herramienta de apoyo a la gestión de asistencia y comunicación de
                  las instituciones educativas. La institución mantiene la responsabilidad final
                  sobre las decisiones académicas y administrativas que tome usando la
                  información del sistema. Willay no se hace responsable por decisiones tomadas
                  exclusivamente en base a la plataforma sin la verificación correspondiente de
                  la institución.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">11. Cambios a estos Términos</h2>
                <p className="mt-3">
                  Podemos actualizar estos Términos para reflejar cambios en el servicio o en la
                  normativa aplicable. La fecha de "Última actualización" en la parte superior
                  indica la versión vigente. Si un cambio afecta tus derechos, te avisaremos en la
                  plataforma o por correo.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">12. Contacto</h2>
                <p className="mt-3">
                  Willay, con atención en Lima, Perú.
                  <br />
                  Correo:{' '}
                  <a href="mailto:willaysoporte@gmail.com" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                    willaysoporte@gmail.com
                  </a>
                </p>
              </section>
            </article>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
