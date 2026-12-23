import type { Metadata } from "next";
import { Nunito_Sans, Source_Serif_4 } from "next/font/google";
import { PhoneFrame } from "@/components/phone";
import { Providers } from "@/components/providers";
import "./globals.css";

const nunito = Nunito_Sans({ variable: "--font-nunito", subsets: ["latin"] });
const serif4 = Source_Serif_4({ variable: "--font-serif4", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eco Food",
  description: "Buy surplus food for less and track what is about to expire.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${serif4.variable} antialiased`}>
      <body>
        <PhoneFrame>
          <Providers>{children}</Providers>
        </PhoneFrame>
      </body>
    </html>
  );
}
