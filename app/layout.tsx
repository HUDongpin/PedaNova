import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ClientProviders } from "@/components/ClientProviders";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pedanova.tech"),
  title: "PedaNova Ed-Tech | Adaptive Interactive Learning Systems",
  description:
    "PedaNova Ed-Tech researches and develops GAIS, a General Adaptive Interactive System for AI-powered adaptive learning across subjects, regions, and training contexts.",
  icons: {
    icon: "/assets/pedanova-mark-transparent.png",
    apple: "/assets/pedanova-mark-transparent.png"
  },
  openGraph: {
    title: "PedaNova Ed-Tech | Adaptive Interactive Learning Systems",
    description:
      "GAIS is PedaNova’s General Adaptive Interactive System for AI-powered adaptive learning across subjects, regions, and training contexts.",
    images: ["/assets/pedanova-logo-dark-bg.png"],
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        {/* Set theme + language on <html> before first paint to avoid a flash of the
            wrong theme/lang for returning dark-mode or non-English visitors. Mirrors
            the state initialization in ClientProviders. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('pedanova-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}var l=localStorage.getItem('pedanova-language');var m={en:'en',zhHant:'zh-Hant',zh:'zh-Hans'};if(l&&m[l]){document.documentElement.lang=m[l];}}catch(e){}})();"
          }}
        />
        <ClientProviders>
          <div className="relative min-h-screen overflow-hidden bg-hero-mesh dark:bg-navy">
            <div className="pointer-events-none fixed inset-0 -z-10">
              <div className="absolute left-[8%] top-24 h-72 w-72 rounded-full bg-skybrand/20 blur-3xl dark:bg-skybrand/12" />
              <div className="absolute right-[12%] top-40 h-80 w-80 rounded-full bg-lavender/20 blur-3xl dark:bg-lavender/14" />
              <div className="absolute bottom-10 left-[38%] h-72 w-72 rounded-full bg-goldbrand/10 blur-3xl" />
            </div>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <ScrollToTopButton />
          </div>
        </ClientProviders>
        <Analytics />
      </body>
    </html>
  );
}
