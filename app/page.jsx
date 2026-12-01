export const metadata = {
  title: "Portfolios — Pedro Converso & Pedro González",
  description: "Portfolios profesionales de Pedro Converso y Pedro González.",
};
export const viewport = { themeColor: "#121513" };
export default function Home() {
  return (
    <div className="page hub-body">
      <div className="hub-shell">
        <header className="hub-head">
          <span>PORTFOLIOS / ORT × UBA</span>
          <span>EDICIÓN 2026</span>
        </header>
        <main className="hub-main">
          <p className="eyebrow">DOS CAMINOS / DOS PERSPECTIVAS</p>
          <h1>
            Dos perfiles.
            <br />
            <em>Dos formas</em> de ver el mundo.
          </h1>
          <p className="hub-desc">
            Dos portfolios profesionales con personalidad propia: ingeniería,
            tecnología, derecho, proyectos y el deporte como parte de la
            historia.
          </p>
          <div className="hub-cards">
            <a className="hub-card hc-converso" href="/converso/">
              <img
                src="/assets/converso-viaje.webp"
                alt="Pedro Converso junto a un lago"
                width="800"
                height="1100"
              />
              <div className="hub-card-copy">
                <span>01 / INGENIERÍA + PROGRAMACIÓN</span>
                <strong>
                  Pedro
                  <br />
                  Converso.
                </strong>
                <span>EXPLORAR PORTFOLIO ↗</span>
              </div>
            </a>
            <a className="hub-card hc-gonzalez" href="/gonzalez/">
              <img
                src="/assets/gonzalez-retrato.webp"
                alt="Retrato de Pedro González"
                width="800"
                height="1100"
              />
              <div className="hub-card-copy">
                <span>02 / DERECHO + TECNOLOGÍA</span>
                <strong>
                  Pedro
                  <br />
                  González.
                </strong>
                <span>EXPLORAR PORTFOLIO ↗</span>
              </div>
            </a>
          </div>
        </main>
        <footer className="hub-footer">
          Diseños originalmente realizados en Figma · ORT Argentina
        </footer>
      </div>
    </div>
  );
}
