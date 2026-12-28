import type { Metadata } from 'next';
import { Caladea, Changa_One } from 'next/font/google';
import './globals.css';
import { LightboxProvider } from '@/components/Lightbox';

const caladea = Caladea({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-caladea',
});

const changaOne = Changa_One({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-changa-one',
});

export const metadata: Metadata = {
  title: "Thobias Zandisko Panjaitan — Full-Stack Web Developer & Data Analyst",
  description:
    "Interactive dossier portfolio of Thobias Zandisko Panjaitan — Computer Science graduate (3.56 GPA), Full-Stack Web Developer & Data Analyst building web systems and applied ML tools.",
  keywords: [
    "Thobias Zandisko Panjaitan",
    "Full-Stack Web Developer",
    "Data Analyst",
    "Machine Learning",
    "Next.js",
    "React",
    "Portfolio",
    "Medan",
  ],
  authors: [{ name: "Thobias Zandisko Panjaitan" }],
  openGraph: {
    title: "Thobias Zandisko Panjaitan — Portfolio",
    description:
      "Full-Stack Web Developer & Data Analyst — explore projects, experience, and case files.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thobias Zandisko Panjaitan — Portfolio",
    description:
      "Full-Stack Web Developer & Data Analyst — explore projects, experience, and case files.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${caladea.variable} ${changaOne.variable}`}>
      <body className="antialiased bg-[#252424] text-white min-h-screen">
        <LightboxProvider>{children}</LightboxProvider>
      </body>
    </html>
  );
}
