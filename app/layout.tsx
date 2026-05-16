import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "AIFlowNote",
    template: "%s | AIFlowNote"
  },
  description:
    "A beginner-friendly AI learning notebook for prompts, workflows, safety, and deployment.",
  metadataBase: new URL("https://aiflownote.vercel.app"),
  applicationName: "AIFlowNote",
  authors: [{ name: "AIFlowNote" }],
  creator: "AIFlowNote",
  publisher: "AIFlowNote",
  keywords: [
    "AIFlowNote",
    "AI learning",
    "AI prompts",
    "AI workflow",
    "AI safety",
    "Next.js"
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "AIFlowNote",
    title: "AIFlowNote",
    description:
      "A beginner-friendly AI learning notebook for prompts, workflows, safety, and deployment."
  },
  twitter: {
    card: "summary",
    title: "AIFlowNote",
    description:
      "A beginner-friendly AI learning notebook for prompts, workflows, safety, and deployment."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
