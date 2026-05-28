import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Caveat, Prata } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const prata = Prata({
  variable: "--font-prata",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Siddhant Dhende | Senior Process & Systems Engineer Portfolio",
  description: "Official digital twin portfolio of Siddhant Dhende - a Cornell Senior Process and Systems Engineer specializing in utility-scale battery energy storage systems (BESS), scalable chemical architectures, and process safety management.",
  keywords: ["Siddhant Dhende", "Process Engineer", "Systems Engineer", "Cornell University", "Tesla BESS", "Battery Energy Storage Systems", "Digital Twin", "Chemical Engineering", "PSM", "HAZOP"],
  authors: [{ name: "Siddhant Dhende", url: "https://siddhantdhende.com" }],
  creator: "Siddhant Dhende",
  metadataBase: new URL("https://siddhantdhende.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Siddhant Dhende | Senior Process & Systems Engineer Portfolio",
    description: "Cornell M.Eng alumnus and Senior Process Engineer specializing in chemical process scaling, utility BESS design, and system digital twins.",
    url: "https://siddhantdhende.com",
    siteName: "Siddhant Dhende Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddhant Dhende | Senior Process & Systems Engineer Portfolio",
    description: "Cornell M.Eng alumnus and Senior Process Engineer specializing in chemical process scaling, utility BESS design, and system digital twins.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `
          }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://siddhantdhende.com/#person",
                  "name": "Siddhant Dhende",
                  "jobTitle": "Senior Process & Systems Engineer",
                  "alumniOf": {
                    "@type": "EducationalOrganization",
                    "name": "Cornell University"
                  },
                  "url": "https://siddhantdhende.com",
                  "description": "Senior Process Engineer specializing in scalable architectures, complex system orchestration, and digital twins.",
                  "sameAs": [
                    "https://linkedin.com/in/siddhant-dhende",
                    "https://instagram.com/4zurit"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://siddhantdhende.com/#website",
                  "url": "https://siddhantdhende.com",
                  "name": "Siddhant Dhende Digital Portfolio",
                  "publisher": {
                    "@id": "https://siddhantdhende.com/#person"
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${prata.variable} ${jetbrainsMono.variable} ${caveat.variable} antialiased bg-background text-foreground font-sans`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
