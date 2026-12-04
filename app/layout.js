import "./globals.css";

export const metadata = {
  title: "Gestión 1-2027 | Primax Charcas N.º 377",
  description: "Cronograma de actividades y recuerdos del Capítulo Primax Charcas N.º 377.",
  icons: { icon: "/media/blason.webp" },
};

export default function Layout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
