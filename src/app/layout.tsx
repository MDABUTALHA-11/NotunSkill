import type { Metadata } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NotunSkill (নতুন Skill) — Learn New Skills. Create New Possibilities.",
  icons: {
    icon: "/images/notunskill-ns-logo.jpg",
    apple: "/images/notunskill-ns-logo.jpg",
  },
  description:
    "Bangladesh's beginner-friendly online learning platform. Learn AI, Content Creation, YouTube, Instagram, ChatGPT, Claude, Gemini, and practical digital skills in Bangla & English.",
  keywords: [
    "NotunSkill",
    "নতুন Skill",
    "Online Learning Bangladesh",
    "AI Content Creator Masterclass",
    "ChatGPT Claude Gemini Bangla Course",
    "Digital Skills Bangladesh",
    "Freelancing Bangladesh",
  ],
  openGraph: {
    title: "NotunSkill (নতুন Skill) — Learn AI & Digital Skills",
    description:
      "নতুন Skill শিখুন, নিজের Future তৈরি করুন। Learn AI, Content Creation and Digital Skills to build your future.",
    type: "website",
    locale: "en_BD",
    siteName: "NotunSkill",
  },
  twitter: {
    card: "summary_large_image",
    title: "NotunSkill (নতুন Skill) — Learn New Skills. Create New Possibilities.",
    description:
      "Learn AI, Content Creation and Digital Skills in Bangla & English.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${hindSiliguri.variable} scroll-smooth antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Archivo+Black&family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&family=Mina:wght@400;700&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-[#111827] font-sans selection:bg-[#8B5CF6]/20 selection:text-[#111827]">
        {children}
      </body>
    </html>
  );
}
