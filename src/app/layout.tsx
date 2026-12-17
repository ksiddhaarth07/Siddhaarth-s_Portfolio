import type { Metadata } from "next";
import "./globals.css";
import { ExperienceProvider } from "@/context/ExperienceContext";
import { Header } from "@/components/ui/Header";
import { MenuOverlay } from "@/components/ui/MenuOverlay";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Preloader } from "@/components/ui/Preloader";

export const metadata: Metadata = {
  metadataBase: new URL("https://siddhaarthk.dev"),
  title: {
    default: "Siddhaarth K — Creative Full-Stack & AI Engineer",
    template: "%s — Siddhaarth K",
  },
  description:
    "Interactive 3D portfolio of Siddhaarth K (siddhaarthk.dev) — AI & Full-Stack engineer building AWS Bedrock gateways, governed AI agents, LLM evaluation suites, and 60Hz WebGL experiences.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://siddhaarthk.dev",
    siteName: "siddhaarthk.dev",
    title: "Siddhaarth K — Creative Full-Stack & AI Engineer",
    description:
      "Interactive 3D portfolio of Siddhaarth K — AWS Bedrock gateways, governed AI agents, LLM reliability benchmarks, and 60Hz WebGL craft.",
    images: [
      {
        url: "/assets/siddhaarth-desk-coding-1.jpg",
        width: 1200,
        height: 900,
        alt: "Siddhaarth K — Creative Full-Stack & AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddhaarth K — Creative Full-Stack & AI Engineer",
    description:
      "Interactive 3D portfolio of Siddhaarth K — AWS Bedrock gateways, governed AI agents, LLM evals, and 60Hz WebGL experiences.",
    images: ["/assets/siddhaarth-desk-coding-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%230E1117'/><text x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%23FFFFFF' font-family='sans-serif' font-weight='700' font-size='28'>SK</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#0E1117] selection:text-white">
        <ExperienceProvider>
          <Preloader />
          <Header />
          <MenuOverlay />
          <CustomCursor />
          {children}
        </ExperienceProvider>
      </body>
    </html>
  );
}
