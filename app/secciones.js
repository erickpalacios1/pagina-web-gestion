"use client";

import { useEffect, useRef, useState } from "react";
import { cronograma, meses, recuerdos, rutaFoto } from "./contenido";

const formatoDia = new Intl.DateTimeFormat("es-BO", { weekday: "long", timeZone: "UTC" });

function Actividad({ actividad, mes }) {
  const { dia, titulo, detalle, grados, encargado, laminas, fotos } = actividad;
  const fecha = new Date(Date.UTC(2027, mes, dia));
  const diaSemana = formatoDia.format(fecha);
  return (
    <details className="actividad">
      <summary>
        <time className="fecha" dateTime={fecha.toISOString().slice(0, 10)}>
          <strong>{String(dia).padStart(2, "0")}</strong>
          <span>{meses[mes].slice(0, 3)}</span>
        </time>
        <span className="actividad-titulo">
          <strong>{titulo}</strong>
          <span>{diaSemana}</span>
        </span>
        <span className="indicador" aria-hidden="true" />
      </summary>
      <div className="actividad-detalle">
        {detalle && <p>{detalle}</p>}
        {grados && <p>Grado Iniciático y Grado DeMolay</p>}
        {encargado && <p><strong>Encargado</strong> {encargado}</p>}
        {laminas && (
          <div className="laminas">
            {laminas.map(([autor, tema]) => (
              <div className="lamina" key={tema}>
                <p className="etiqueta">{autor ? "Tema de la lámina" : "Tema"}</p>
                <p className="tema">{tema}</p>
                {autor && <p>{autor}</p>}
              </div>
            ))}
          </div>
        )}
        {!detalle && !grados && !encargado && !laminas && (
          <p className="fecha-completa">{diaSemana} {dia} de {meses[mes].toLowerCase()} de 2027</p>
        )}
        {fotos && (
          <figure className="fotos-agenda">
            {fotos.map((foto) => (
              <img key={foto} src={rutaFoto(foto)} alt={recuerdos.find(([numero]) => numero === foto)[1]} loading="lazy" />
            ))}
          </figure>
        )}
      </div>
    </details>
  );
}

export function Cronograma() {
  const [mes, setMes] = useState(0);
  const botones = useRef([]);

  function navegarMeses(evento) {
    const destinos = {
      ArrowLeft: (mes + meses.length - 1) % meses.length,
      ArrowRight: (mes + 1) % meses.length,
      Home: 0,
      End: meses.length - 1,
    };
    if (!Object.hasOwn(destinos, evento.key)) return;
    evento.preventDefault();
    const destino = destinos[evento.key];
    setMes(destino);
    botones.current[destino]?.focus();
  }

  return (
    <>
      <div className="meses" role="tablist" aria-label="Meses del cronograma" onKeyDown={navegarMeses}>
        {meses.map((nombre, indice) => (
          <button key={nombre} type="button" id={`mes-${indice}`} role="tab"
            ref={(elemento) => { botones.current[indice] = elemento; }}
            aria-selected={mes === indice} aria-controls={`actividades-${indice}`}
            tabIndex={mes === indice ? 0 : -1} onClick={() => setMes(indice)}>
            {nombre}
          </button>
        ))}
      </div>
      {cronograma.map((actividades, indice) => (
        <div className="actividades" key={indice} id={`actividades-${indice}`} role="tabpanel"
          aria-labelledby={`mes-${indice}`} hidden={mes !== indice}>
          {actividades.map((actividad) => <Actividad key={actividad.dia} actividad={actividad} mes={indice} />)}
        </div>
      ))}
    </>
  );
}

export function Carrusel() {
  const [actual, setActual] = useState(0);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [visible, setVisible] = useState(false);
  const contenedor = useRef(null);
  const miniaturaActual = useRef(null);
  const total = recuerdos.length;
  const [foto, descripcion] = recuerdos[actual];

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => setVisible(entrada.isIntersecting),
      { threshold: 0.3 },
    );
    observador.observe(contenedor.current);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    if (!reproduciendo || !visible) return;
    const intervalo = window.setInterval(() => {
      setActual((indice) => (indice + 1) % total);
    }, 5500);
    return () => window.clearInterval(intervalo);
  }, [reproduciendo, visible, total]);

  useEffect(() => {
    const miniatura = miniaturaActual.current;
    const tira = miniatura.parentElement;
    const destino = miniatura.offsetLeft - (tira.clientWidth - miniatura.offsetWidth) / 2;
    tira.scrollTo({ left: destino });
  }, [actual]);

  function mostrar(indice) {
    setReproduciendo(false);
    setActual((indice + total) % total);
  }

  return (
    <div className="carrusel" ref={contenedor} role="group" aria-roledescription="carrusel"
      aria-label="Recuerdos del capítulo" onKeyDown={(evento) => {
        if (evento.key !== "ArrowLeft" && evento.key !== "ArrowRight") return;
        evento.preventDefault();
        mostrar(actual + (evento.key === "ArrowLeft" ? -1 : 1));
      }}>
      <figure className="diapositiva">
        <div className="visor">
          <img className="fondo-foto" src={rutaFoto(foto)} alt="" loading="lazy" aria-hidden="true" />
          <img className="foto-principal" src={rutaFoto(foto)} alt={descripcion} loading="lazy" />
        </div>
        <figcaption className="solo-lector" aria-live={reproduciendo ? "off" : "polite"}>
          {descripcion}. Imagen {actual + 1} de {total}.
        </figcaption>
      </figure>
      <div className="miniaturas">
        {recuerdos.map(([numero, nombre], indice) => (
          <button type="button" key={numero} ref={indice === actual ? miniaturaActual : null}
            aria-label={`Foto ${indice + 1}: ${nombre}`}
            aria-current={indice === actual ? "true" : undefined} onClick={() => mostrar(indice)}>
            <img src={rutaFoto(numero)} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <div className="controles">
        <button type="button" onClick={() => mostrar(actual - 1)}>Anterior</button>
        <button type="button" onClick={() => setReproduciendo(!reproduciendo)}>
          {reproduciendo ? "Pausar" : "Reproducir"}
        </button>
        <button type="button" onClick={() => mostrar(actual + 1)}>Siguiente</button>
      </div>
    </div>
  );
}
