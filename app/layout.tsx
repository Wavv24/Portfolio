import type { Metadata, Viewport } from "next";
import { profile } from "@/lib/profile";
import "./globals.css";
import "./island.css";
import "./about.css";
import "./opening.css";
import "./theme.css";

export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  title: profile.title,
  description: profile.intro,
  openGraph: { title: profile.title, description: profile.intro, images: ["/images/developer.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Set the saved palette before the intro paints, even on a static page.
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("ronan:theme")==="light") document.documentElement.dataset.theme="light"}catch{}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
