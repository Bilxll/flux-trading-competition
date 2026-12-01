
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FLUX TRADING COMPETITION | Trade. Compete. Win.",
  description:
    "Pakistan's next-generation demo trading championship. Compete for PKR 5 million and prove your trading skills.",
  applicationName: "FLUX Trading Competition",
  keywords: [
    "FLUX",
    "Trading Competition",
    "Pakistan",
    "Forex",
    "Demo Trading",
    "Trading Championship"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="site-background" />
        <div className="site-glow" />
        {children}
      </body>
    </html>
  );
}
