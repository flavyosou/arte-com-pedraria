import "./globals.css";

export const metadata = {
  title: "Arte com Pedraria | Bolsas e acessórios feitos com carinho",
  description: "Conheça bolsas, peças com pedraria e acessórios da Arte com Pedraria. Faça seu pedido pelo WhatsApp."
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
