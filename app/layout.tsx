import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "./providers";
import BodyWrapper from "./BodyWrapper";

export const metadata: Metadata = {
  title: {
    default: "Earn While Sleeping",
    template: "%s | Earn While Sleeping",
  },
  description:
    "Earn While Sleeping — binary referral network, team growth, deposits and withdrawals in one place.",
  /* Favicon: `app/icon.svg` (Earn While Sleeping mark) — picked up automatically by Next.js */
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="cryptomus" content="f0cbf466" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <BodyWrapper>
          <Providers>{children}</Providers>
        </BodyWrapper>
      </body>
    </html>
  );
}
