import type { Metadata } from "next";
import { Outfit, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./provider";
import { FilmNoise } from "@/components/ui/FilmNoise";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});

const jetbrains = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Harshed Abdulla · Blockchain engineer (ERC-4337, tokenization, Rust)",
  description: "Blockchain engineer with about two years across EVM and Rust: reserve-backed token issuance on Polygon, ERC-4337 smart accounts with passkeys, and Rust/Wasm on ICP. ETHIndia 2024 Arkane track winner. Open to remote roles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${playfair.variable} ${jetbrains.variable} font-sans bg-[#000000]`}>
        <FilmNoise />
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
      </body>
    </html>
  );
}
