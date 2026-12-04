export const meses = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio",
];

export const cronograma = [
  [
    { dia: 22, titulo: "Instalación de la oficialidad 1-2027", fotos: [17] },
    { dia: 29, titulo: "Tenida Ordinaria", laminas: [["Daniel Villegas", "El propósito de pertenecer"]] },
  ],
  [
    { dia: 12, titulo: "Tenida Ordinaria", laminas: [["Matias Aguilar", "El encuentro con uno mismo"]] },
    { dia: 19, titulo: "Tenida Ordinaria", laminas: [["Pablo Zubieta", "El peso de nuestras decisiones"]] },
    { dia: 20, titulo: "Actividad de la salud mental y en contra del suicidio" },
    {
      dia: 26, titulo: "Tenida Ordinaria", grados: true,
      laminas: [
        ["Iber Obarrio", "La conquista de uno mismo"],
        ["Sergio Valda", "El mito del carro alado y el dominio del alma"],
      ],
    },
  ],
  [
    { dia: 5, titulo: "Tenida Ordinaria", laminas: [["Gustavo Mendoza", "Lo que nuestros ojos no alcanzan a ver"]] },
    { dia: 12, titulo: "Ceremonia del Abrazo", encargado: "Diego Goytia" },
    { dia: 21, titulo: "Filantrópica de reforestación" },
  ],
  [
    { dia: 2, titulo: "Tenida Ordinaria", detalle: " Posible Presentación de Armas", laminas: [["", "Jacques de Molay: una vida, una convicción"]] },
    {
      dia: 9, titulo: "Tenida Ordinaria", grados: true,
      laminas: [
        ["Rafael Cabrera", "Lo que somos cuando nadie nos observa"],
        ["Octavio Mirabal", "El anillo de Giges y la fragilidad de la virtud"],
      ],
    },
    { dia: 16, titulo: "Tenida Ordinaria", laminas: [["Facundo Azurduy", "Dar sin esperar, servir sin ser visto"]] },
    { dia: 18, titulo: "Filantrópico del Día del Niño" },
    { dia: 23, titulo: "Balotaje" },
    { dia: 30, titulo: "Tenida Ordinaria", laminas: [["Esteban Velasquez", "La comodidad de la indiferencia"]] },
  ],
  [
    { dia: 7, titulo: "Examen de elevación" },
    {
      dia: 14, titulo: "Tenida Ordinaria", grados: true,
      laminas: [
        ["Guido Zarate", "La humildad de sabernos incompletos"],
        ["Sebastian Cardozo", "La ignorancia del sabio y la ilusión del conocimiento"],
      ],
    },
    { dia: 15, titulo: "Taller de primeros auxilios" },
    { dia: 21, titulo: "Ceremonia de las Flores", encargado: "Ruddy Albis" },
    { dia: 28, titulo: "Tenida Ordinaria", laminas: [["Fabian Ríos", "Las raíces invisibles del ser"]] },
    { dia: 30, titulo: "Ceremonia de Elevación" },
  ],
  [
    { dia: 4, titulo: "Tenida Ordinaria", laminas: [["Ignacio Bohorquez", "La distancia entre convivir y comprender"]] },
    { dia: 6, titulo: "Iniciación" },
    { dia: 11, titulo: "Tenida Ordinaria", laminas: [["Segundo consejero", "La interdependencia humana"]] },
    { dia: 18, titulo: "Ceremonia Ordinaria", laminas: [["Primer consejero", "El privilegio de servir, la responsabilidad de liderar"]] },
    { dia: 25, titulo: "Ceremonia Ordinaria", laminas: [["Erick Palacios", "El sentido de trascender"]] },
    { dia: 27, titulo: "Actividad de Confraternización", fotos: [3, 8] },
  ],
  [
    { dia: 2, titulo: "Elecciones" },
  ],
];

export const recuerdos = [
  [15, "Retrato del capítulo en el salón"],
  [16, "Foto grupal en la plaza"],
  [3, "Encuentro junto al río"],
  [17, "Ceremonia en el salón"],
  [8, "Encuentro en la cancha cubierta"],
  [2, "Selfie grupal durante un encuentro"],
  [9, "Retrato grupal en la escalera"],
  [10, "Foto grupal en un espacio comunitario"],
  [12, "Retrato del grupo en el salón"],
  [20, "Foto grupal en la cancha al aire libre"],
  [22, "Retrato con el estandarte del capítulo"],
  [4, "Retrato de tres compañeros"],
  [5, "Retrato de los asistentes a un encuentro"],
  [6, "Foto grupal al aire libre"],
  [7, "Foto grupal frente a un mural"],
  [11, "Otra toma del grupo en el salón"],
  [13, "Otra toma en el espacio comunitario"],
  [14, "Otra toma del capítulo en el salón"],
  [18, "Foto grupal en un salón de reuniones"],
  [19, "Otra toma del grupo en la plaza"],
  [21, "Retrato con vestimenta ceremonial"],
];

export function rutaFoto(numero) {
  return `/media/recuerdo-${String(numero).padStart(2, "0")}.webp`;
}
