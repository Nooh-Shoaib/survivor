import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Lora,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Unbounded,
} from "next/font/google";
import "./globals.css";

const sectionTitle = Unbounded({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-section-title",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "SURVIVOR | The Home of Survivors",
  description:
    "SURVIVOR is the first Token ever dedicated, in honor of women from all parts of the world. Built on solid Tokenomics to drive financial inclusion and empowerment in Blockchain.",
  icons: {
    icon: "/images/survi.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${lora.variable} ${jakarta.variable} ${jetbrainsMono.variable} ${sectionTitle.variable} h-full scroll-smooth antialiased dark`}
    >
      <body className="min-h-full bg-[#050507] text-[#f7f4ec] font-sans selection:bg-[#d4af37]/30 selection:text-[#fceaa6] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
