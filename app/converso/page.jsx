import PortfolioInteractions from "../portfolio-interactions";

export const metadata = {
  title: "Pedro Converso — Ingeniería & Programación",
  description:
    "Pedro Converso. Ingeniería Industrial, programación, proyectos y deportes.",
};
export const viewport = { themeColor: "#111310" };
export default function Converso() {
  return (
    <div className="page converso-body">
      <div className="site-frame converso" id="top">
        <header className="c-header">
          <a className="c-logo" href="/converso/">
            PC© <span>/ CONVERSO</span>
          </a>
          <nav className="desktop-nav">
            <a href="#proyecto">01 / TRABAJO</a>
            <a href="#perfil">02 / SOBRE MÍ</a>
            <a href="#personal">03 / FUERA DE PISTA</a>
            <a href="/" title="Ver ambos portfolios">
              AMBOS ↗
            </a>
          </nav>
          <button
            className="menu-button"
            aria-expanded="false"
            aria-label="Mostrar navegación"
          >
            MENÚ +
          </button>
        </header>
        <nav className="mobile-nav">
          <a href="#proyecto">TRABAJO</a>
          <a href="#perfil">SOBRE MÍ</a>
          <a href="#personal">FUERA DE PISTA</a>
          <a href="/">AMBOS PORTFOLIOS ↗</a>
        </nav>
        <main>
          <section className="c-hero">
            <div className="c-hero-left">
              <p className="c-hero-kicker">PEDRO</p>
              <h1>CONVERSO</h1>
              <div className="orange-bar"></div>
              <p className="hero-subtitle">
                ESTUDIANTE DE INGENIERÍA INDUSTRIAL
                <br />
                UBA × ORT TIC
              </p>
              <p className="c-hero-code">
                PROGRAMACIÓN / SISTEMAS / CURIOSIDAD
              </p>
            </div>
            <div className="c-hero-right">
              <div className="c-photo-frame">
                <img
                  src="/assets/converso-viaje.webp"
                  alt="Pedro Converso contemplando un lago durante un viaje"
                  fetchPriority="high"
                />
              </div>
              <p>UN LUGAR PARA CAMBIAR LA PERSPECTIVA ↗</p>
            </div>
          </section>
          <section className="c-manifesto" data-reveal="">
            <p>
              NO ME INTERESA SOLO CÓMO FUNCIONA ALGO.
              <br />
              <strong>ME INTERESA CÓMO PODRÍA FUNCIONAR MEJOR.</strong>
            </p>
          </section>
          <section className="c-section c-profile" id="perfil">
            <div className="c-section-label">
              <span>01</span> EL PERFIL / ACADEMIA + TECNOLOGÍA
            </div>
            <div className="c-profile-grid">
              <h2>
                ESTUDIAR
                <br />
                SISTEMAS.
                <br />
                PENSAR EN
                <br />
                PERSONAS.
              </h2>
              <article className="c-copy-panel">
                <span>UN POCO SOBRE MÍ</span>
                <p>
                  Soy Pedro Converso. Estudio Ingeniería Industrial en la UBA y
                  me formé en la orientación TIC de ORT. La programación me
                  interesa porque me permite convertir una idea en algo que
                  puedo probar, cambiar y mejorar.
                </p>
                <p>
                  Me atrae la combinación entre análisis, tecnología y proyectos
                  que requieren pensar en equipo.
                </p>
              </article>
            </div>
            <h3 className="c-kicker-heading">
              LO QUE QUIERO
              <br />
              SEGUIR APRENDIENDO
            </h3>
            <div className="c-skills-grid">
              <article className="skill-card">
                <b>01</b>
                <h4>DISEÑAR PROCESOS</h4>
                <p>
                  Pensar cómo ordenar un problema completo y encontrar puntos
                  donde mejorar.
                </p>
              </article>
              <article className="skill-card dark">
                <b>02</b>
                <h4>PROGRAMAR IDEAS</h4>
                <p>
                  Usar la tecnología para construir herramientas, probar
                  hipótesis y aprender.
                </p>
              </article>
              <article className="skill-card">
                <b>03</b>
                <h4>TRABAJAR CON OTROS</h4>
                <p>
                  Escuchar perspectivas distintas y convertirlas en decisiones
                  concretas.
                </p>
              </article>
            </div>
          </section>
          <section className="c-section c-work" id="proyecto">
            <div className="c-section-label">
              <span>02</span> PROYECTO DESTACADO / ESTUDIO DE CASO
            </div>
            <h2>
              Una idea no vale
              <br />
              hasta que se prueba.
            </h2>
            <div className="legalmind-c">
              <div className="lm-left">
                <span className="lm-tag">ACADEMIA / PROYECTO GRUPAL</span>
                <h3>
                  LEGAL
                  <br />
                  MIND.
                </h3>
                <p className="lm-eyebrow">
                  PLATAFORMA PARA ANALIZAR INFORMACIÓN DE EXPEDIENTES
                </p>
                <p>
                  Como proyecto escolar, trabajamos en una plataforma pensada
                  para organizar documentación jurídica, consultar información y
                  acompañar el análisis de causas complejas.
                </p>
                <small>
                  IDEA / ORGANIZAR &nbsp; • &nbsp; HERRAMIENTAS / IA
                  <br />
                  ÁREA / TECNOLOGÍA + DERECHO
                </small>
              </div>
              <div className="lm-ui">
                <div className="lm-topbar">
                  LEGALMIND <span>CASOS &nbsp; DOCUMENTOS &nbsp; IA</span>
                </div>
                <div className="lm-ui-body">
                  <strong>Expediente / resumen</strong>
                  <p>Resumen de información y referencias</p>
                  <div className="lm-ui-cards">
                    <div>
                      <b>DOCUMENTOS</b>
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>
                    <div>
                      <b>CRONOLOGÍA</b>
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>
                  </div>
                  <div className="lm-ui-terminal">
                    <span>CONSULTAR EL EXPEDIENTE</span>
                    <p>¿Qué ocurrió entre dos fechas?</p>
                    <p>
                      → Ver documentos citados
                      <br />→ Organizar hechos
                      <br />→ Preparar un análisis
                    </p>
                  </div>
                </div>
                <small>MAQUETA CONCEPTUAL · PROYECTO ACADÉMICO</small>
              </div>
            </div>
          </section>
          <section className="c-section c-method">
            <div className="c-section-label">
              <span>03</span> CAJA DE HERRAMIENTAS / INTERESES
            </div>
            <h2>
              MÁS QUE UN
              <br />
              STACK: UNA FORMA
              <br />
              DE PENSAR.
            </h2>
            <div className="method-list">
              <div>
                <span>01 / OBSERVAR</span>
                <strong>IDENTIFICAR</strong>
                <p>Qué está pasando, a quién afecta y qué información falta.</p>
              </div>
              <div>
                <span>02 / PROBAR</span>
                <strong>EXPERIMENTAR</strong>
                <p>
                  Escribir código y explorar distintas soluciones sin dar nada
                  por hecho.
                </p>
              </div>
              <div>
                <span>03 / ITERAR</span>
                <strong>MEJORAR</strong>
                <p>
                  Tomar decisiones a partir de lo aprendido y volver a intentar.
                </p>
              </div>
            </div>
          </section>
          <section className="c-education">
            <div className="c-education-top">04 / EDUCACIÓN Y RECORRIDO</div>
            <div className="c-education-grid">
              <h2>
                DOS CAMINOS.
                <br />
                UNA MISMA
                <br />
                CURIOSIDAD.
              </h2>
              <div className="education-items">
                <article>
                  <span>UNIVERSIDAD DE BUENOS AIRES</span>
                  <h3>
                    INGENIERÍA
                    <br />
                    INDUSTRIAL
                  </h3>
                  <p>
                    Formación universitaria con foco en procesos, análisis y
                    optimización.
                  </p>
                </article>
                <article>
                  <span>ORT ARGENTINA</span>
                  <h3>ORIENTACIÓN TIC</h3>
                  <p>
                    Formación tecnológica, programación y proyectos
                    colaborativos.
                  </p>
                </article>
              </div>
            </div>
          </section>
          <section className="c-personal" id="personal">
            <div className="c-personal-band">
              OFF THE CLOCK / EL LADO PERSONAL
            </div>
            <div className="c-personal-intro">
              <h2>NO TODO ES CÓDIGO.</h2>
              <p>
                Básquet, River, NBA y NFL. Una parte importante de quién soy
                también pasa por competir, compartir y seguir a mis equipos.
              </p>
            </div>
            <div className="c-section-label">
              <span>05</span> MIS EQUIPOS / MIS COLORES
            </div>
            <article className="river-panel">
              <div className="river-text">
                <span>01 / RIVER PLATE</span>
                <h3>
                  EL
                  <br />
                  MONUMENTAL.
                </h3>
                <p>
                  UN CLUB. UNA PASIÓN.
                  <br />
                  ROJO Y BLANCO.
                </p>
              </div>
              <div className="river-photos">
                <img
                  src="/assets/converso-monumental.webp"
                  alt="Vista aérea del estadio Monumental de River Plate"
                />
                <img
                  src="/assets/converso-madrid.webp"
                  alt="River Plate campeón de la Copa Libertadores 2018 en Madrid"
                />
              </div>
            </article>
            <div className="sports-duo">
              <article className="gsw-panel">
                <span>02 / NBA</span>
                <h3>
                  GOLDEN
                  <br />
                  STATE
                </h3>
                <strong>WARRIORS</strong>
                <img
                  src="/assets/converso-curry.webp"
                  alt="Stephen Curry de los Golden State Warriors"
                />
              </article>
              <article className="niners-panel">
                <span>03 / NFL</span>
                <h3>
                  SAN
                  <br />
                  FRANCISCO
                </h3>
                <strong>49ERS</strong>
                <img
                  src="/assets/converso-purdy.webp"
                  alt="Brock Purdy de los San Francisco 49ers"
                />
              </article>
            </div>
            <div className="basket-panel">
              <div>
                <span>CLUB ARQUITECTURA / BÁSQUET</span>
                <h3>El esfuerzo también es colectivo.</h3>
                <p>
                  Juego al básquet en el Club Arquitectura, en la zona de Av.
                  Beiró y Av. Constituyentes. Con mis compañeros fuimos
                  campeones: una experiencia de compromiso y trabajo en equipo.
                </p>
              </div>
              <img
                src="/assets/converso-equipo.webp"
                alt="Pedro Converso y sus compañeros de básquet celebrando un campeonato"
                loading="lazy"
              />
            </div>
          </section>
          <section className="c-stories">
            <div className="c-section-label">
              <span>06</span> MÁS ALLÁ DE MIS PROYECTOS / FAMILIA Y VIAJES
            </div>
            <div className="c-story family-story">
              <img
                src="/assets/converso-familia.webp"
                alt="Pedro Converso durante un viaje junto a Ulises, Simón y Sara Converso"
                loading="lazy"
              />
              <div>
                <h2>
                  CRECER EN
                  <br />
                  EQUIPO.
                </h2>
                <p>
                  Soy trillizo: comparto esta historia con mis hermanos Ulises y
                  Simón Converso. También tenemos una hermana, Sara. Mi familia
                  es una parte esencial de quién soy.
                </p>
              </div>
            </div>
            <div className="c-section-label">
              <span>07</span> VIAJAR / EXPLORAR / CAMBIAR DE PERSPECTIVA
            </div>
            <div className="c-story travel-story">
              <div>
                <h2>
                  SALIR DE LA
                  <br />
                  RUTINA PARA
                  <br />
                  MIRAR DISTINTO.
                </h2>
                <p>
                  Además de la ingeniería, la programación y el deporte,
                  disfruto viajar y conocer nuevos lugares. Es una manera de
                  ampliar la mirada y descubrir otras formas de vivir y pensar.
                </p>
              </div>
              <img
                src="/assets/converso-viaje.webp"
                alt="Pedro Converso sentado frente a un lago durante un viaje"
                loading="lazy"
              />
            </div>
          </section>
          <section className="c-contact" id="contacto">
            <span>08 / CONECTEMOS</span>
            <div className="contact-row">
              <h2>
                ¿ARMAMOS
                <br />
                ALGO BUENO?
              </h2>
              <a
                href="mailto:?subject=Contacto%20portfolio%20Pedro%20Converso"
                aria-label="Abrir aplicación de correo para contactar"
              >
                ESCRIBIME ↗
              </a>
            </div>
            <p>
              BUENOS AIRES / INGENIERÍA + PROGRAMACIÓN / DATOS DE CONTACTO A
              COMPLETAR
            </p>
          </section>
        </main>
        <footer className="site-footer">
          <span>PEDRO CONVERSO © 2026</span>
          <a href="/gonzalez/">VER PORTFOLIO DE PEDRO GONZÁLEZ ↗</a>
        </footer>
      </div>
      <button className="to-top" aria-label="Volver arriba">
        ↑
      </button>
      <PortfolioInteractions />
    </div>
  );
}
