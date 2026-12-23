import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { PhoneFrame } from "@/components/phone";
import { Providers } from "@/components/providers";
import "./globals.css";

const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eco Food",
  description: "Buy surplus food for less and track what is about to expire.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${roboto.variable} antialiased`}>
      <body>
        <PhoneFrame>
          <Providers>{children}</Providers>
        </PhoneFrame>
      </body>
    </html>
  );
}
