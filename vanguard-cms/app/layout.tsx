import type { Metadata } from "next";
import "./globals.css";
import ToastContainer from "@/components/ui/ToastNotification";

export const metadata: Metadata = {
  title: "Vanguard CMS — Luxury AI-Powered Learning Platform",
  description:
    "Next-gen learning management system with AI tutoring, live sessions, and premium course experiences. Powered by Gemini AI.",
  keywords: ["LMS", "learning management", "AI tutor", "online courses", "education"],
  openGraph: {
    title: "Vanguard CMS",
    description: "Luxury AI-Powered Learning Platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body className="font-body bg-base text-text-primary antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ToastContainer />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
