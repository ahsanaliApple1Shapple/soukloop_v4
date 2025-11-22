import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ReactQueryProvider } from "@/src/lib/react-query";
import { SWRProvider } from "@/src/lib/swr";
import "./globals.css";
import Providers from "@/components/Providers"; // ✅ NextAuth Session Provider wrapper
import { CartProvider } from "@/app/context/CartContext"; // ✅ Added Cart Context
import { ThemeProvider } from "@/components/theme-provider"; // ✅ Added Theme Provider

export const metadata: Metadata = {
  title: "SoukLoop",
  description: "Created with v0",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <style suppressHydrationWarning>{`
          html {
            font-family: ${GeistSans.style.fontFamily};
            --font-sans: ${GeistSans.variable};
            --font-mono: ${GeistMono.variable};
          }
        `}</style>
      </head>
      <body>
        {/* ✅ Wrap everything inside providers */}
        <Providers>
          <ThemeProvider>
            <ReactQueryProvider>
              <SWRProvider>
                <CartProvider>
                  {children}
                </CartProvider>
              </SWRProvider>
            </ReactQueryProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
