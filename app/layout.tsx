import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "./providers";
import BodyWrapper from "./BodyWrapper";

export const metadata: Metadata = {
  title: {
    default: "Dazzle Posh",
    template: "%s | Dazzle Posh",
  },
  description:
    "Dazzle Posh — binary referral network, team growth, deposits and withdrawals in one place.",
  icons: {
    icon: [{ url: "/finalLogo.png", type: "image/png" }],
    apple: [{ url: "/finalLogo.png" }],
  },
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
