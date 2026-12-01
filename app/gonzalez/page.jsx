import PortfolioInteractions from "../portfolio-interactions";

export const metadata = {
  title: "Pedro González — Derecho & Tecnología",
  description:
    "Portfolio de Pedro González. Estudiante de Derecho en UBA, proyectos de tecnología y flag football.",
};
export const viewport = { themeColor: "#122320" };
export default function Gonzalez() {
  return (
    <div className="page gonzalez-body">
      <div className="site-frame gonzalez" id="top">
        <header className="g-header">
          <a href="/gonzalez/">GONZÁLEZ / 001</a>
          <nav className="desktop-nav">
            <a href="#perfil">PERFIL</a>
            <a href="#formacion">FORMACIÓN</a>
            <a href="#caso">CASO DE ESTUDIO</a>
            <a href="#deporte">OTRA FACETA</a>
            <a href="/">AMBOS ↗</a>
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
          <a href="#perfil">PERFIL</a>
          <a href="#formacion">FORMACIÓN</a>
          <a href="#caso">CASO DE ESTUDIO</a>
          <a href="#deporte">DEPORTE</a>
          <a href="/">AMBOS ↗</a>
        </nav>
        <main>
          <section className="g-hero">
            <div className="g-hero-title">
              <h1>
                PEDRO
                <br />
                GONZÁLEZ.
              </h1>
              <div className="g-red-mark"></div>
              <h2>ESTUDIANTE DE DERECHO / UBA</h2>
              <p>
                Me interesa entender cómo se construyen los argumentos, cómo se
                interpreta la información y qué papel puede jugar la tecnología
                en el ámbito jurídico.
              </p>
            </div>
            <div className="g-portrait">
              <img
                src="/assets/gonzalez-retrato.webp"
                alt="Retrato de Pedro González"
                fetchPriority="high"
              />
            </div>
            <p className="g-hero-foot">PG / 2026 / EXPEDIENTE PERSONAL</p>
          </section>
          <div className="g-ticker">
            DERECHO &nbsp; • &nbsp; TECNOLOGÍA &nbsp; • &nbsp; TRABAJO EN EQUIPO
            &nbsp; • &nbsp; DEPORTE
          </div>
          <section className="g-section g-profile" id="perfil">
            <div className="g-section-label">
              <span>01</span> PERFIL / QUÉ ME MUEVE
            </div>
            <div className="g-profile-grid">
              <h2>
                Antes de encontrar
                <br />
                respuestas, hay que
                <br />
                hacer buenas preguntas.
              </h2>
              <div>
                <span>UNA PRESENTACIÓN PERSONAL</span>
                <p>
                  Soy Pedro González. Estudio Derecho en la Universidad de
                  Buenos Aires, después de haber cursado la orientación TIC en
                  ORT. Mi interés por lo jurídico convive con una mirada
                  tecnológica y con actividades donde la estrategia y el trabajo
                  en equipo son centrales.
                </p>
              </div>
            </div>
            <div className="g-statement">
              <span>LA MIRADA</span>
              <h3>
                Aprender a observar, ordenar
                <br />
                la información y fundamentar.
              </h3>
            </div>
            <div className="g-values">
              <article>
                <b>01</b>
                <h3>
                  LECTURA
                  <br />
                  CRÍTICA
                </h3>
                <p>Entender una situación antes de establecer una posición.</p>
              </article>
              <article>
                <b>02</b>
                <h3>
                  ARGUMENTOS
                  <br />
                  CLAROS
                </h3>
                <p>
                  Poder explicar una idea, defenderla y revisar sus fundamentos.
                </p>
              </article>
              <article>
                <b>03</b>
                <h3>
                  CAMBIO DE
                  <br />
                  PERSPECTIVA
                </h3>
                <p>
                  Cruzar lo aprendido en Derecho con herramientas digitales.
                </p>
              </article>
            </div>
          </section>
          <section className="g-section g-education" id="formacion">
            <div className="g-section-label">
              <span>02</span> FORMACIÓN / RECORRIDO
            </div>
            <h2>
              El estudio como
              <br />
              punto de partida.
            </h2>
            <div className="g-schools">
              <article>
                <span>EDUCACIÓN UNIVERSITARIA</span>
                <h3>UBA</h3>
                <em>Derecho</em>
                <p>
                  Actualmente cursando la carrera de Derecho.
                  <br />
                  Interés por análisis, lectura y argumentación.
                </p>
              </article>
              <article>
                <span>SECUNDARIA / TECNOLOGÍA</span>
                <h3>ORT</h3>
                <em>Orientación TIC</em>
                <p>
                  Una base escolar orientada a tecnología,
                  <br />
                  programación y proyectos colaborativos.
                </p>
              </article>
            </div>
          </section>
          <section className="g-section g-case" id="caso">
            <div className="g-section-label">
              <span>03</span> CASO DE ESTUDIO / AULA × DERECHO
            </div>
            <h2>
              LA TECNOLOGÍA
              <br />
              TAMBIÉN PUEDE
              <br />
              ORDENAR EL CAOS.
            </h2>
            <article className="g-legalmind">
              <div className="g-case-text">
                <span>CASO Nº 001 / PROYECTO ACADÉMICO</span>
                <h3>LEGALMIND</h3>
                <p>
                  Un proyecto escolar para trabajar con grandes volúmenes de
                  información jurídica, ordenar expedientes y explorar cómo la
                  IA puede ayudar a interpretar documentos y encontrar
                  conexiones.
                </p>
                <span>QUÉ PROBLEMA ABORDA</span>
                <p>
                  La dificultad de encontrar información relevante en
                  documentación compleja. La solución propuesta pone el foco en
                  estructura, búsqueda y análisis.
                </p>
                <small>PROYECTO ESCOLAR COLABORATIVO</small>
              </div>
              <div className="g-case-demo">
                <div className="g-case-demo-nav">
                  LEGALMIND / EXPLORAR DOCUMENTOS
                </div>
                <strong>01 / Causa y documentación</strong>
                <div className="g-demo-lines">
                  <p>Detalle de los hechos</p>
                  <p>Línea temporal de actuaciones</p>
                  <p>Análisis de documentos</p>
                  <p>Búsqueda y referencias</p>
                </div>
                <div className="g-demo-footer">
                  CONSULTAR / COMPARAR / INVESTIGAR
                  <small>Maqueta conceptual del proyecto</small>
                </div>
              </div>
            </article>
          </section>
          <section className="g-section g-axes">
            <div className="g-section-label">
              <span>04</span> ÁREAS EN LAS QUE QUIERO PROFUNDIZAR
            </div>
            <h2>
              PENSAR UN CASO
              <br />
              DESDE MÁS DE UN LUGAR.
            </h2>
            <div className="g-axis">
              <em>A</em>
              <strong>DERECHO</strong>
              <p>Interpretar y contextualizar información.</p>
            </div>
            <div className="g-axis">
              <em>B</em>
              <strong>COMUNICACIÓN</strong>
              <p>Sostener y transmitir argumentos.</p>
            </div>
            <div className="g-axis">
              <em>C</em>
              <strong>TECNOLOGÍA</strong>
              <p>
                Explorar herramientas útiles para analizar datos y documentos.
              </p>
            </div>
          </section>
          <section className="g-sports" id="deporte">
            <div className="g-sports-content">
              <span>05 / EL OTRO CAMPO DE JUEGO</span>
              <h2>
                LA ESTRATEGIA
                <br />
                NO TERMINA EN
                <br />
                EL AULA.
              </h2>
              <p>
                Juego flag football en Corsarios (Buenos Aires), donde me
                desempeño como wide receiver (WR). Es una posición que combina
                velocidad, lectura de jugadas y coordinación con el equipo.
              </p>
            </div>
            <figure className="g-flag-image">
              <img
                src="/assets/gonzalez-flag.webp"
                alt="Pedro González jugando flag football con la camiseta 81 en Corsarios"
                loading="lazy"
              />
              <figcaption>CORSARIOS / WIDE RECEIVER · #81</figcaption>
            </figure>
          </section>
          <section className="g-fandom">
            <h2>LA TRIBUNA TAMBIÉN ES PARTE DE MI HISTORIA.</h2>
            <div className="g-team-grid">
              <article className="g-river">
                <span>01 / FÚTBOL</span>
                <h3>
                  RIVER
                  <br />
                  PLATE
                </h3>
                <img
                  src="/assets/gonzalez-monumental.webp"
                  alt="Vista aérea del estadio Monumental de River Plate"
                  loading="lazy"
                />
                <p>ROJO Y BLANCO</p>
              </article>
              <article className="g-nuggets">
                <span>02 / NBA</span>
                <h3>
                  DENVER
                  <br />
                  NUGGETS
                </h3>
                <img
                  src="/assets/gonzalez-jokic.webp"
                  alt="Nikola Jokić de los Denver Nuggets jugando al básquet"
                  loading="lazy"
                />
                <p>AZUL / ORO</p>
              </article>
              <article className="g-broncos">
                <span>03 / NFL</span>
                <h3>
                  DENVER
                  <br />
                  BRONCOS
                </h3>
                <img
                  src="/assets/gonzalez-nix.webp"
                  alt="Bo Nix con la camiseta número diez de los Denver Broncos"
                  loading="lazy"
                />
                <p>NARANJA / AZUL</p>
              </article>
            </div>
          </section>
          <section className="g-travel" id="viajes">
            <div>
              <span>06 / MÁS ALLÁ DEL ESTUDIO</span>
              <h2>
                CAMBIAR DE
                <br />
                PAISAJE.
                <br />
                CAMBIAR LA
                <br />
                MIRADA.
              </h2>
              <p>
                También disfruto viajar, conocer otros lugares y salir de la
                rutina. Son experiencias que me permiten observar las cosas
                desde nuevas perspectivas.
              </p>
            </div>
            <img
              src="/assets/gonzalez-viaje.webp"
              alt="Pedro González de viaje frente a un paisaje montañoso"
              loading="lazy"
            />
          </section>
          <section className="g-contact" id="contacto">
            <span>07 / CONTACTO</span>
            <div>
              <h2>¿HABLAMOS?</h2>
              <a href="mailto:?subject=Contacto%20portfolio%20Pedro%20González">
                CONTACTAR ↗
              </a>
            </div>
            <p>
              PEDRO GONZÁLEZ / FORMACIÓN Y PROYECTOS / DATOS DE CONTACTO A
              COMPLETAR
            </p>
          </section>
        </main>
        <footer className="site-footer">
          <span>PEDRO GONZÁLEZ © 2026</span>
          <a href="/converso/">VER PORTFOLIO DE PEDRO CONVERSO ↗</a>
        </footer>
      </div>
      <button className="to-top" aria-label="Volver arriba">
        ↑
      </button>
      <PortfolioInteractions />
    </div>
  );
}
