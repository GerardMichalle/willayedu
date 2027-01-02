import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react'
import Container from '../components/Container'
import Footer from '../layouts/Footer'
import Logo from '../components/Logo'

export default function Privacy() {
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
              Política de privacidad
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Willay es la plataforma que una institución educativa (jardín, instituto o centro
              educativo) contrata para gestionar su asistencia y su comunicación y, según los
              módulos que active, sus notas y libretas, la conducta y la convivencia. En términos
              de la Ley N.º 29733, Ley de Protección de Datos Personales del Perú, y su Reglamento
              (D.S. N.º 016-2024-JUS):{' '}
              <strong className="text-ink">la institución es la titular del banco de datos
              personales</strong> de sus estudiantes, apoderados y docentes, y{' '}
              <strong className="text-ink">Willay actúa como encargada del tratamiento</strong>,
              procesando esos datos únicamente por cuenta e instrucción de la institución, bajo un
              acuerdo escrito de encargo de tratamiento.
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Además, <strong className="text-ink">cualquier persona puede crear una cuenta
              personal en Willay Academy</strong>, la sección de cursos de Willay. Esas cuentas no
              pertenecen a ninguna institución: en su caso,{' '}
              <strong className="text-ink">Willay es titular del banco de datos y responsable del
              tratamiento</strong>.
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
                  <p className="mt-2 text-ink-faint">Última actualización: 2 de enero de 2027</p>
                </div>
              </div>
            </div>

            <article className="mt-10 select-text space-y-9 text-[15px] leading-7 text-ink-soft sm:text-base">
              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">1. Alcance</h2>
                <p className="mt-3">
                  En esta política, «Willay» es quien ofrece este servicio, con atención en Lima, Perú. La
                  política aplica a los sitios web de Willay (willay.app y willayedu.com) y a la
                  aplicación móvil Willay para Android, usados por personal administrativo,
                  docentes, estudiantes y apoderados de las instituciones que contratan la
                  plataforma, y por las personas que crean una cuenta personal en Willay Academy.
                  Describe qué datos personales tratamos, con qué fin, por cuánto tiempo, con
                  quién los compartimos y cómo puedes ejercer tus derechos sobre ellos.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">2. Qué datos recopilamos</h2>
                <p className="mt-3">Los datos que trata el sistema dependen del rol de cada persona:</p>
                <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-brand-soft/40">
                        <th className="border-b border-line px-4 py-3 font-semibold text-ink">Perfil</th>
                        <th className="border-b border-line px-4 py-3 font-semibold text-ink">Datos</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top font-medium text-ink">Estudiante</td>
                        <td className="border-b border-line px-4 py-3 align-top">
                          Nombres y apellidos, DNI, fecha de nacimiento, fotografía de perfil y de
                          portada, aula (grado y sección), código de estudiante, código de tarjeta
                          RFID/QR de su credencial y registros de asistencia (hora, punto de
                          acceso, entrada o salida, y si la lectura fue fuera de su turno). Solo si
                          la institución activa esos módulos: notas de conducta (méritos y
                          observaciones), libretas y notas académicas.
                        </td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top font-medium text-ink">Apoderado (padre/madre/tutor)</td>
                        <td className="border-b border-line px-4 py-3 align-top">
                          Nombres y apellidos, DNI, teléfono, correo electrónico, vínculo con el/los
                          estudiante(s) a su cargo, notificaciones de ingreso/salida de sus hijos.
                        </td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top font-medium text-ink">Docente / personal administrativo</td>
                        <td className="border-b border-line px-4 py-3 align-top">
                          Nombres y apellidos, correo electrónico, DNI y teléfono (si la
                          institución los registra), especialidad, rol dentro de la institución,
                          aulas o cursos asignados, y el registro de lo que hace en la plataforma
                          (por ejemplo, quién registró una nota de conducta o publicó un
                          comunicado).
                        </td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top font-medium text-ink">Comunicados y módulos opcionales</td>
                        <td className="border-b border-line px-4 py-3 align-top">
                          Comunicados: título, texto, imagen opcional, y quién los leyó y cuándo
                          (para el seguimiento de lectura). Si la institución activa el módulo de
                          convivencia: los reportes (categoría, descripción y archivos adjuntos) y
                          quién los envió. Si activa notas y libretas: el documento de la libreta
                          que sube el tutor.
                        </td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top font-medium text-ink">Cuenta personal de Willay Academy</td>
                        <td className="border-b border-line px-4 py-3 align-top">
                          Nombres y apellidos, correo electrónico, contraseña (cifrada), la
                          aceptación de los términos y de esta política, y la dirección IP desde la
                          que se creó la cuenta (para impedir que se creen cuentas falsas en
                          masa). Si decides subirla, tu fotografía de perfil. Para comprobar que
                          el correo es tuyo, también un código temporal de 6 dígitos que se te
                          envía a ese correo y la fecha en que lo confirmaste.
                        </td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top font-medium text-ink">Quien estudia en Willay Academy (estudiantes, docentes, apoderados y cuentas personales)</td>
                        <td className="border-b border-line px-4 py-3 align-top">
                          Avance en cada curso: qué ejercicios resolvió y si usó ayuda, pasos
                          marcados como hechos, puntaje de los quizzes, días en que estudió (para
                          la racha), última lección abierta y el nombre que elige para su
                          certificado. No se guardan las respuestas que escribe.
                        </td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top font-medium text-ink">Quien compra un curso de pago de Willay Academy</td>
                        <td className="border-b border-line px-4 py-3 align-top">
                          Nombre y correo de la cuenta, curso comprado, medio de pago (Yape, Plin
                          o PayPal), monto y moneda, número de operación (o ID de la transacción
                          de PayPal) y nombre del pagador, tal como la persona los escribe al
                          registrar el pago, estado de la revisión (en revisión, aprobado o
                          rechazado), motivo si se rechaza, y las fechas. No recibimos ni
                          guardamos datos de tarjetas ni las claves de Yape, Plin o PayPal.
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 align-top font-medium text-ink">Cualquier usuario con cuenta</td>
                        <td className="px-4 py-3 align-top">
                          Correo y contraseña (la contraseña se guarda cifrada, nunca en texto
                          plano), fotografía de perfil opcional, fecha del último acceso, registro
                          de inicios de sesión (fecha, hora y dirección IP), preferencias de
                          notificación.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-4">
                  <strong className="text-ink">Registro de actividad.</strong> La plataforma
                  registra quién hizo cada acción importante (por ejemplo, publicar un
                  comunicado, registrar una nota de conducta o cambiar un dato), con la fecha, la
                  hora y la dirección IP, para la seguridad del sistema y para que el
                  administrador de cada institución pueda revisar lo ocurrido en su propia
                  institución, en la pantalla Actividad. Los registros de inicio de sesión se
                  eliminan automáticamente a los 90 días y los de renovación de sesión, a los 30
                  días.
                </p>

                <h3 className="mt-6 text-base font-semibold text-ink">Datos específicos de la aplicación móvil</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-ink">Cámara:</strong> se usa para escanear el código QR
                    de la credencial de un estudiante al registrar asistencia, para el escáner de
                    documentos (hojas, DNI y carnés) y para el lector de códigos QR y de barras. Al
                    registrar asistencia la app no guarda fotos ni video: solo lee el texto del
                    código QR en el momento del escaneo. Las fotos del escáner se procesan en el
                    propio celular (recorte, filtros y lectura del texto) y solo se guardan donde
                    la persona decide: en la galería o en la carpeta de descargas del celular
                    (carpeta Willay), o en la app con la que elige compartirlas. Willay no recibe
                    ni guarda en sus servidores las fotos ni los documentos escaneados.
                  </li>
                  <li>
                    <strong className="text-ink">Escáner sin cuenta:</strong> el escáner se puede
                    usar sin crear una cuenta ni iniciar sesión, y en ese caso no nos da ningún
                    dato personal.
                  </li>
                  <li>
                    <strong className="text-ink">Archivos del celular:</strong> si la persona elige
                    una imagen o un PDF de su celular (por ejemplo, para escanear desde la galería,
                    leer un código de una imagen o convertir un PDF a Word), el archivo se abre y
                    se procesa solo en el celular y no se envía a Willay.
                  </li>
                  <li>
                    <strong className="text-ink">Micrófono:</strong> solo se usa en la herramienta
                    Dictar del escáner, cuando la persona toca el botón del micrófono, y la app pide
                    el permiso la primera vez. El reconocimiento de voz lo hace el servicio de voz
                    de Android que el celular tenga configurado (normalmente el de Google), que
                    puede procesar el audio según su propia política de privacidad. Willay no
                    graba, no guarda ni recibe el audio. El texto reconocido se queda en el celular
                    mientras la app está abierta, salvo que la persona lo copie, lo comparta o lo
                    guarde como Word.
                  </li>
                  <li>
                    <strong className="text-ink">Escuchar:</strong> la lectura en voz alta del texto
                    escaneado usa el motor de voz de Android del propio celular, con una voz que
                    funciona sin internet. Willay no recibe el texto ni el audio.
                  </li>
                  <li>
                    <strong className="text-ink">Traducir:</strong> la traducción del texto escaneado
                    se hace en el celular con Google ML Kit, que también reconoce el idioma del
                    texto. La primera vez que se usa un idioma, la app pide permiso y descarga de
                    Google su paquete de traducción (unos 30 MB), que queda guardado en el celular y
                    se puede quitar desde la misma app. El texto que se traduce no sale del celular.
                  </li>
                  <li>
                    <strong className="text-ink">Lector de texto y de códigos:</strong> la función A
                    texto, la lectura de hojas escaneadas y el lector de códigos usan Google ML Kit,
                    que viene dentro de la app y funciona en el celular. Las imágenes y el texto no
                    salen del celular. ML Kit puede enviar a Google datos técnicos de uso (modelo y
                    sistema del celular, versión de la app, rendimiento y errores, con un
                    identificador de la instalación) para su diagnóstico, según la documentación de
                    Google.
                  </li>
                  <li>
                    <strong className="text-ink">Notificaciones push:</strong> si el usuario las
                    activa, el dispositivo recibe un identificador de Firebase Cloud Messaging
                    (FCM), usado exclusivamente para enviarle avisos de la institución
                    (ingreso/salida de un hijo, comunicados). En la versión web, si activas los
                    avisos del navegador, guardamos la suscripción que tu navegador genera (una
                    dirección de su servicio de notificaciones y sus claves de cifrado) con el
                    mismo fin. Estos identificadores no se usan para publicidad ni se comparten
                    con anunciantes: Willay no muestra publicidad.
                  </li>
                  <li>
                    <strong className="text-ink">Almacenamiento local del dispositivo:</strong> la
                    sesión iniciada y, en el caso del personal que usa el celular como lector de
                    asistencia, la credencial del lector configurada y las lecturas de asistencia
                    pendientes de sincronizar si el dispositivo se quedó sin conexión: todo esto
                    se guarda solo en el propio dispositivo, no se envía a ningún tercero. Willay
                    Academy guarda además en el dispositivo una copia del avance de cada curso,
                    separada por persona, para no perder lo hecho si se corta la conexión, y se borra al cerrar sesión.
                  </li>
                  <li>
                    <strong className="text-ink">Compras:</strong> la app Android no permite
                    comprar cursos. Las compras se hacen solo en el sitio web.
                  </li>
                </ul>

                <h3 className="mt-6 text-base font-semibold text-ink">Datos de este sitio web (willayedu.com)</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-ink">Tu visita:</strong> como en cualquier sitio web,
                    el servidor que lo aloja (Vercel) recibe la dirección IP y datos técnicos de
                    tu visita, y las tipografías se cargan desde Google Fonts, que también recibe
                    tu dirección IP. No usamos cookies de publicidad o de seguimiento.
                  </li>
                  <li>
                    <strong className="text-ink">Estadísticas de visitas:</strong> usamos Vercel
                    Web Analytics para saber cuántas personas visitan el sitio y qué páginas miran.
                    Registra la página que visitas, el sitio desde el que llegaste, tu ubicación
                    aproximada (país y ciudad) y el tipo de dispositivo, sistema y navegador. No
                    usa cookies de terceros y no queda asociado a tu dirección IP ni a tu
                    identidad: cada visita se reconoce con un código anónimo que se descarta a las
                    24 horas.
                  </li>
                  <li>
                    <strong className="text-ink">Encuesta de experiencia:</strong> si decides
                    responderla, guardamos tu calificación (de 1 a 5), tu comentario opcional
                    (hasta 280 caracteres) y un identificador aleatorio que se crea en tu
                    navegador para que la encuesta no se repita. No pedimos nombre ni correo, y te
                    pedimos no escribir datos personales en el comentario.
                  </li>
                  <li>
                    <strong className="text-ink">Asistente de chat:</strong> funciona en tu
                    navegador: lo que escribes no se envía a ningún servidor.
                  </li>
                  <li>
                    <strong className="text-ink">Mensajes:</strong> si pulsas un botón para escribirnos,
                    se abre Gmail, WhatsApp o tu aplicación de correo con un mensaje listo para
                    enviar. Lo que compartas desde ahí se rige por las condiciones de
                    esos servicios.
                  </li>
                  <li>
                    <strong className="text-ink">Almacenamiento del navegador:</strong> se usa
                    solo para recordar que ya respondiste la encuesta y detalles menores del
                    asistente de chat.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">3. Para qué usamos estos datos</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Registrar y consultar la asistencia diaria (entrada/salida) de cada estudiante.</li>
                  <li>Notificar a los apoderados cuando su hijo ingresa o sale de la institución.</li>
                  <li>Gestionar estudiantes, aulas y turnos y, si la institución activa esos módulos, sus notas y libretas, la conducta y la convivencia.</li>
                  <li>Emitir la credencial digital/física del estudiante (código QR).</li>
                  <li>Publicar y distribuir comunicados de la institución.</li>
                  <li>Administrar cuentas de usuario, autenticación y control de acceso por rol.</li>
                  <li>Generar reportes y estadísticas agregadas para la dirección de la institución.</li>
                  <li>Mantener un registro de actividad (auditoría) de las acciones importantes.</li>
                  <li>Brindar los cursos de Willay Academy y guardar el avance de cada persona para que pueda retomarlo desde cualquier dispositivo.</li>
                  <li>Verificar que el correo de una cuenta personal pertenece a quien la crea, con un código que se envía a ese correo.</li>
                  <li>Registrar y revisar los pagos de los cursos de pago, y dar acceso al curso cuando el pago se aprueba.</li>
                  <li>Conocer la experiencia de quienes visitan este sitio web y mejorarlo, con la encuesta opcional.</li>
                </ul>
                <p className="mt-3">
                  Willay no usa estos datos con fines publicitarios ni los vende ni los cede a
                  terceros para marketing.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">4. Base legal</h2>
                <p className="mt-3">
                  El tratamiento se sustenta en el consentimiento otorgado por la institución
                  (como titular del banco de datos) al momento de la matrícula, conforme al
                  Artículo 13 de la Ley N.º 29733, así como en la ejecución de la relación
                  contractual entre la institución y las familias, y en el cumplimiento de
                  obligaciones vinculadas a la prestación del servicio educativo.
                </p>
                <p className="mt-3">
                  En las cuentas personales de Willay Academy, el tratamiento se basa en el
                  consentimiento que la persona otorga al crear su cuenta, cuando acepta los
                  términos y esta política (Artículo 13 de la Ley N.º 29733). Puede retirarlo en
                  cualquier momento eliminando su cuenta. En las compras de cursos, el
                  tratamiento se basa además en la ejecución de la compra que la propia persona
                  solicita.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">5. Datos de niñas, niños y adolescentes</h2>
                <p className="mt-3">
                  De acuerdo con el Artículo 22 del Reglamento de la Ley N.º 29733, el tratamiento
                  de datos personales de menores de edad requiere el consentimiento de quien
                  ejerce su patria potestad o tutela. En las cuentas que da una institución, este
                  consentimiento lo recaba la institución directamente con el padre, madre o
                  apoderado al momento de la matrícula, y Willay no solicita ni recibe
                  consentimiento directamente de los estudiantes menores de edad.
                </p>
                <p className="mt-3">
                  Willay Academy permite que cualquier persona cree una cuenta personal. Quien
                  tenga menos de 14 años solo puede crearla con el permiso de su madre, padre o
                  tutor, y así lo declara al registrarse. Para estas cuentas pedimos solo los
                  datos mínimos (nombre, correo y contraseña), no mostramos publicidad y no
                  compartimos sus datos con terceros con fines comerciales. Si eres madre, padre o
                  tutor y tu hija o hijo creó una cuenta sin tu permiso, escríbenos a{' '}
                  <a href="mailto:willaysoporte@gmail.com" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                    willaysoporte@gmail.com
                  </a>{' '}
                  y la eliminaremos.
                </p>
                <p className="mt-3">
                  Los derechos sobre los datos de un menor (acceso, rectificación, cancelación,
                  oposición) los ejerce su padre, madre o apoderado, directamente ante la
                  institución.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">6. Conservación de los datos</h2>
                <p className="mt-3">
                  Los datos se conservan mientras el estudiante, apoderado o docente mantenga
                  vínculo activo con la institución, y durante el plazo adicional que exija la
                  normativa educativa o tributaria aplicable para la conservación de registros
                  escolares. Cuando la institución instruye la eliminación de un registro (por
                  ejemplo, al retirarse un estudiante), Willay la ejecuta sobre los sistemas que
                  administra.
                </p>
                <p className="mt-3">
                  Las cuentas personales de Willay Academy se conservan mientras la persona no las
                  elimine. Al eliminarla (en Willay Academy, menú de tu cuenta,{' '}
                  <em>Eliminar mi cuenta</em>) se borran de inmediato tu nombre, tu correo, tu
                  contraseña, tu foto, tu avance en los cursos y tus sesiones abiertas. Por
                  seguridad conservamos un registro técnico de accesos (fecha, hora y dirección IP
                  de los inicios de sesión y de la creación y eliminación de la cuenta), ya sin
                  vínculo con tu nombre ni con tu correo. Los datos eliminados pueden seguir en las
                  copias de seguridad de la base de datos durante un tiempo limitado, hasta que
                  estas se reemplacen por otras nuevas.
                </p>
                <p className="mt-3">
                  <strong className="text-ink">Excepción: pagos de cursos.</strong> El registro de
                  un pago de un curso de pago es un registro contable y no se borra al eliminar la
                  cuenta. Se conservan el nombre y el correo que la persona tenía en ese momento,
                  el curso, el monto, el medio de pago, el número de operación y las fechas,
                  durante el plazo que exijan las normas contables y tributarias, y solo se usan
                  para atender esa compra y esas obligaciones. Quien elimina su cuenta pierde el
                  acceso a los cursos de pago.
                </p>
                <p className="mt-3">
                  Las respuestas de la encuesta de este sitio web (calificación, comentario
                  opcional e identificador aleatorio) no incluyen tu nombre ni tu correo. Si
                  quieres que se elimine tu respuesta, escríbenos al correo de contacto.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">7. Con quién compartimos los datos</h2>
                <p className="mt-3">
                  Willay no vende ni cede datos personales a terceros con fines comerciales. Para
                  poder operar el servicio, sí se apoya en los siguientes encargados
                  subcontratados, cada uno tratando datos únicamente para la función indicada:
                </p>
                <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-brand-soft/40">
                        <th className="border-b border-line px-4 py-3 font-semibold text-ink">Proveedor</th>
                        <th className="border-b border-line px-4 py-3 font-semibold text-ink">Función</th>
                        <th className="border-b border-line px-4 py-3 font-semibold text-ink">Datos involucrados</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top">Servidor de alojamiento (infraestructura en la nube)</td>
                        <td className="border-b border-line px-4 py-3 align-top">Alojar la base de datos y el backend del sistema</td>
                        <td className="border-b border-line px-4 py-3 align-top">Todos los datos descritos en la sección 2</td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top">Vercel</td>
                        <td className="border-b border-line px-4 py-3 align-top">Alojar las páginas de los sitios web, recibir las respuestas de la encuesta de este sitio y contar sus visitas (Vercel Web Analytics)</td>
                        <td className="border-b border-line px-4 py-3 align-top">Dirección IP y datos técnicos de cada visita (registros de acceso estándar), respuestas de la encuesta y estadísticas anónimas de visitas</td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top">Neon (base de datos en la nube)</td>
                        <td className="border-b border-line px-4 py-3 align-top">Guardar las respuestas de la encuesta de este sitio</td>
                        <td className="border-b border-line px-4 py-3 align-top">Calificación, comentario opcional e identificador aleatorio</td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top">Google Fonts</td>
                        <td className="border-b border-line px-4 py-3 align-top">Cargar las tipografías de los sitios web</td>
                        <td className="border-b border-line px-4 py-3 align-top">Dirección IP de quien visita el sitio</td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top">Google Firebase Cloud Messaging y el servicio de notificaciones de tu navegador</td>
                        <td className="border-b border-line px-4 py-3 align-top">Entregar notificaciones push a la app Android y al navegador</td>
                        <td className="border-b border-line px-4 py-3 align-top">Identificador del dispositivo o del navegador, título y texto del aviso</td>
                      </tr>
                      <tr>
                        <td className="border-b border-line px-4 py-3 align-top">Google ML Kit (incluido en la app Android)</td>
                        <td className="border-b border-line px-4 py-3 align-top">Leer en el celular el texto de las hojas escaneadas y los códigos QR y de barras, reconocer el idioma del texto y traducirlo, y descargar los paquetes de idiomas</td>
                        <td className="border-b border-line px-4 py-3 align-top">Datos técnicos de uso (modelo y sistema del celular, versión de la app, rendimiento y errores, identificador de la instalación) y el pedido del paquete de idioma que se descarga. No recibe las imágenes ni el texto</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 align-top">Resend</td>
                        <td className="px-4 py-3 align-top">Envío de correos transaccionales (activación de cuenta, recuperación de contraseña, verificación del correo y avisos sobre tu compra)</td>
                        <td className="px-4 py-3 align-top">Correo electrónico, nombre y el contenido del aviso</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-4">
                  <strong className="text-ink">Pagos de cursos.</strong> Quien compra paga desde su
                  propia app de Yape o de Plin, o en la página de PayPal. Willay no recibe ni
                  guarda los datos de tu tarjeta ni las claves de esos servicios: solo guarda lo
                  que tú escribes al registrar el pago (número de operación o ID de la
                  transacción, y tu nombre). Esos servicios tratan tus datos según sus propias
                  políticas de privacidad.
                </p>
                <p className="mt-4">
                  Algunos de estos proveedores procesan datos en servidores fuera del Perú
                  (transferencia internacional de datos personales), lo cual se realiza conforme
                  al Artículo 15 de la Ley N.º 29733, exigiendo a cada proveedor garantías
                  contractuales de protección adecuadas para los datos que procesa.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">8. Seguridad</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Las contraseñas se almacenan cifradas (nunca en texto plano).</li>
                  <li>Toda comunicación entre la app/web y el servidor viaja cifrada (HTTPS/TLS).</li>
                  <li>Los datos de cada institución están aislados de los de las demás.</li>
                  <li>El acceso a cada dato está limitado según el rol del usuario (un docente no ve lo mismo que un administrador y un apoderado solo ve a sus propios hijos).</li>
                  <li>Las fotografías y documentos se sirven mediante enlaces firmados de corta duración, no URLs públicas permanentes.</li>
                  <li>El código QR de la credencial no contiene datos personales: solo un identificador que únicamente tiene sentido dentro del sistema de la institución.</li>
                  <li>Hacemos copias de seguridad periódicas de la base de datos para poder recuperar la información ante una falla.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">9. Tus derechos (ARCO)</h2>
                <p className="mt-3">
                  Como titular de tus datos personales (o, si eres el padre/madre/apoderado de un
                  menor, en representación de este), tienes derecho a solicitar en cualquier
                  momento:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li><strong className="text-ink">Acceso:</strong> conocer qué datos tuyos (o de tu hijo/a) están registrados.</li>
                  <li><strong className="text-ink">Rectificación:</strong> corregir datos inexactos o incompletos.</li>
                  <li><strong className="text-ink">Cancelación:</strong> solicitar la eliminación de tus datos cuando ya no sean necesarios para la finalidad que los originó.</li>
                  <li><strong className="text-ink">Oposición:</strong> oponerte a un tratamiento específico de tus datos.</li>
                </ul>
                <p className="mt-3">
                  Para ejercer estos derechos, contacta primero a tu institución (titular del
                  banco de datos), o escríbenos directamente a{' '}
                  <a href="mailto:willaysoporte@gmail.com" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                    willaysoporte@gmail.com
                  </a>{' '}
                  y coordinaremos con la institución correspondiente. Responderemos dentro de los
                  plazos establecidos por la Ley N.º 29733 y su Reglamento.
                </p>
                <p className="mt-3">
                  Si tienes una cuenta personal de Willay Academy, ejerces estos derechos
                  directamente ante Willay: puedes eliminar tu cuenta tú mismo desde el menú de tu
                  cuenta, o escribirnos al mismo correo. Los pasos y lo que se conserva están en{' '}
                  <a href="https://willay.app/legal/eliminar-cuenta" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                    Eliminar mi cuenta
                  </a>.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">10. Cambios a esta política</h2>
                <p className="mt-3">
                  Podemos actualizar esta política para reflejar cambios en el sistema o en la
                  normativa aplicable. La fecha de "Última actualización" en la parte superior
                  indica la versión vigente. Cambios significativos se comunicarán a las
                  instituciones clientes y, en las cuentas personales, con un aviso en la
                  plataforma o por correo.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-medium text-ink sm:text-2xl">11. Willay Editor</h2>
                <p className="mt-3">
                  Willay Editor (editor.willayedu.com) es un editor de PDF que funciona dentro de tu
                  navegador y no pide cuenta. Tus documentos se procesan en tu equipo y no se envían
                  a Willay. Los borradores, el contador de documentos gratis y, si eliges
                  recordarla, tu firma se guardan solo en ese navegador: puedes eliminar los
                  borradores desde el panel del editor o borrar todo desde los datos del navegador.
                </p>
                <p className="mt-3">
                  Como en cualquier sitio web, el proveedor de alojamiento (Vercel) puede registrar
                  datos técnicos de la visita, como la dirección IP y el navegador. Si pides
                  soporte, recibimos lo que escribas en tu correo o mensaje. El asistente de
                  inteligencia artificial todavía no está disponible; actualizaremos esta política
                  antes de activarlo.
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
