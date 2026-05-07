import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "ChatInfer | AI Inference and Chatbot Platform",
    template: "%s | ChatInfer",
  },

  description:
    "ChatInfer helps teams build, deploy, and scale AI chat applications with fast, reliable AI inference APIs, chatbot tools, and knowledge base assistants.",
  metadataBase: new URL("https://chatinfer.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ChatInfer — AI Inference and Chatbot Platform",
    description:
      "ChatInfer helps teams build, deploy, and scale AI chat applications with fast, reliable AI inference APIs, chatbot tools, and knowledge base assistants.",
    url: "https://chatinfer.com",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ChatInfer — AI Inference and Chatbot Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChatInfer — AI Inference and Chatbot Platform",
    description:
      "ChatInfer helps teams build, deploy, and scale AI chat applications with fast, reliable AI inference APIs, chatbot tools, and knowledge base assistants.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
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
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
