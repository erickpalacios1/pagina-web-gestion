import { Carrusel, Cronograma } from "./secciones";

export default function Home() {
  return (
    <>
      <a className="salto" href="#contenido">Ir al contenido</a>
      <header className="cabecera" id="inicio">
        <div className="ancho barra">
          <a className="marca" href="#inicio">
            <img src="/media/blason.webp" alt="" width="32" height="42" />
            <span>Primax Charcas 377 <small> N.º 75004</small></span>
          </a>
          <nav aria-label="Navegación principal">
            <a href="#cronograma">Cronograma</a>
            <a href="#recuerdos">Recuerdos</a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <section className="portada" aria-labelledby="titulo">
          <div className="ancho portada-interior">
            <div className="portada-texto">
              <p className="ceja"><span className="rombo" /> Capítulo Primax Charcas 377 N.º 75004</p>
              <h1 id="titulo">Gestión <em>1-2027</em></h1>
              <p className="bajada">Nuestro cronograma de actividades y los recuerdos de la hermandad.</p>
              <a className="boton-portada" href="#cronograma">Ver cronograma</a>
            </div>
            <img className="heraldica" src="/media/blason.webp" alt="Blasón del Capítulo Primax Charcas N.º 377"
              width="450" height="600" fetchPriority="high" />
          </div>
        </section>

        <section className="agenda" id="cronograma" aria-labelledby="titulo-agenda">
          <div className="ancho">
            <div className="encabezado-agenda">
              <div>
                <p className="ceja"><span className="rombo" /> Enero a julio de 2027</p>
                <h2 id="titulo-agenda">Cronograma</h2>
              </div>
              <p>Elige un mes y abre una fecha para ver los detalles de la actividad.</p>
            </div>
            <Cronograma />
          </div>
        </section>

        <section className="memoria" id="recuerdos" aria-labelledby="titulo-recuerdos">
          <div className="ancho">
            <p className="ceja"><span className="rombo" /> Álbum del capítulo</p>
            <h2 id="titulo-recuerdos">Nuestros <em>recuerdos</em></h2>
            <Carrusel />
          </div>
        </section>

        <section className="cierre" aria-label="Mensaje de cierre">
          <div className="ancho">
            <div className="adorno" aria-hidden="true"><span className="rombo" /></div>
            <blockquote>“Que ser hermanos<br />se note en cómo nos cuidamos<br />y en cómo servimos.”</blockquote>
          </div>
        </section>
      </main>
    </>
  );
}
