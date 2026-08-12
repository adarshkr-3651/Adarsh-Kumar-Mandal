import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adarsh Kumar Mandal | Full Stack Developer & AI/ML Enthusiast",
  description:
    "Personal portfolio of Adarsh Kumar Mandal — BSc Computer Science (Hons.) graduate from Herald College Kathmandu (University of Wolverhampton). Specializing in MERN stack web applications, hybrid AI recommendation engines, and cloud systems.",
  keywords: [
    "Adarsh Kumar Mandal",
    "Full Stack Developer",
    "MERN Stack Engineer",
    "AI/ML Developer",
    "Herald College Kathmandu",
    "University of Wolverhampton",
    "Dosro Bazar",
    "Nepse Attire",
    "Nepal Stock Exchange",
    "Recommendation System",
    "Cloud Computing"
  ],
  authors: [{ name: "Adarsh Kumar Mandal" }],
  creator: "Adarsh Kumar Mandal",
  openGraph: {
    title: "Adarsh Kumar Mandal — Full Stack Developer & AI/ML Engineer",
    description:
      "Computer Science graduate building scalable MERN web applications, intelligent recommendation systems, and cloud microservices.",
    url: "https://adarshmandal.com",
    siteName: "Adarsh Kumar Mandal Portfolio",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Adarsh Kumar Mandal — Full Stack Developer & AI/ML Enthusiast",
    description:
      "Computer Science graduate building scalable MERN web applications, intelligent recommendation systems, and cloud microservices."
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Adarsh Kumar Mandal",
    jobTitle: "Full Stack Developer & AI/ML Enthusiast",
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Herald College Kathmandu / University of Wolverhampton"
    },
    knowsAbout: [
      "Full Stack Web Development",
      "MERN Stack",
      "Artificial Intelligence",
      "Machine Learning",
      "Recommendation Systems",
      "Cloud Systems"
    ]
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-purple-500/30 selection:text-purple-200`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
