import type { Metadata } from "next";
import "../../public/assets/tokens/tokens.css";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fore Coffee | Grind The Essentials",
  description:
    "Dibuat dari biji kopi Indonesia pilihan untuk pengalaman minum kopi terbaik setiap hari.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
