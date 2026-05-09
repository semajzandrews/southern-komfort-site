import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Southern Komfort Bar & Grill | Soul Food · City of Orange, NJ",
  description:
    "Experience soulful Southern cuisine, craft cocktails, hookah, and live DJ entertainment at Southern Komfort Bar & Grill — 501 Central Ave, City of Orange, NJ. Open Tue–Sun.",
  keywords:
    "soul food Orange NJ, Southern comfort food, bar and grill City of Orange, hookah lounge NJ, live DJ Orange NJ, Black-owned restaurant NJ",
  authors: [{ name: "Southern Komfort Bar & Grill" }],
  openGraph: {
    title: "Southern Komfort Bar & Grill | Soul Food · City of Orange, NJ",
    description:
      "Soulful Southern cuisine, craft cocktails, hookah & live entertainment. 501 Central Ave, City of Orange, NJ. Call (973) 672-9100.",
    locale: "en_US",
    type: "website",
  },
  other: {
    "theme-color": "#1A1210",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="smoke-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
