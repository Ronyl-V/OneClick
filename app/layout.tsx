// app/layout.tsx
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import localFont from "next/font/local";

const winkyRough = localFont({
  src: "../public/fonts/WinkyRough.ttf",
  variable: "--font-winky",
  display: "swap",
});

export const metadata = {
  title: "OneClick",
  description: "Plateforme de services entre Clients et Artisans au Cameroun",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="fr">
        <body className={`${winkyRough.variable}`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
