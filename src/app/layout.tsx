import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "JOSÉ MANUEL GARCÍA // Software Engineer & Full Stack Developer",
  description: "Ingeniero en Sistemas especializado en el desarrollo de soluciones escalables, ciencia de datos y arquitecturas de software modernas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground antialiased`}
      >
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(112,0,255,0.05),transparent_50%)]" />
          <div className="cyber-grid absolute inset-0 opacity-20" />
          <div className="scanner-line absolute top-0 left-0 right-0 z-10" />
        </div>
        {children}
      </body>
    </html>
  );
}
