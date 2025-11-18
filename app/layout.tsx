import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prontuário Simples",
  description: "Apenas isso, seus prontuários, nada mais.",
};

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import HeroUIThemeProvider from "../components/HeroUIThemeProvider/HeroUIThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <HeroUIThemeProvider>
          <Header />
          {children}
          <Footer />
        </HeroUIThemeProvider>
      </body>
    </html>
  );
}
