import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import MobileNav from './components/MobileNav'
import DesktopNav from './components/DesktopNav'
const arabicFont = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={arabicFont.variable}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- Material Symbols is not available through next/font/google. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0,0&display=block"
        />
      </head>
      <body>
        <div className="flex min-h-screen">
          <DesktopNav />

          <main className="min-w-0 flex-1 pb-20 lg:pb-0">
            {children}
          </main>
        </div>

        <MobileNav />
      </body>

    </html>
  );
}
