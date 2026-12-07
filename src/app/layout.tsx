import type { Metadata, Viewport } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toaster";
import { getSiteSettings } from "@/lib/settings";
import { getContactSettings } from "@/lib/contact-settings";
import { getAiAssistantSettings } from "@/lib/ai/config";
import { GlobalFloaters } from "@/components/floating/global-floaters";

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.plickifyacademy.com";

export const revalidate = 60;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = settings?.seo_title || "Plickify Academy | Learn, Grow";
  const description =
    settings?.seo_description ||
    "An online academy — build your skills with courses, lessons, and quizzes.";

  return {
    metadataBase: new URL(APP_URL),
    title: {
      default: title,
      template: "%s | Plickify Academy",
    },
    description,
    icons: {
      icon: [
        { url: "/api/favicon", type: "image/x-icon" },
        { url: "/icon.png", type: "image/png", sizes: "32x32" },
      ],
      shortcut: "/favicon.ico",
      apple: "/apple-icon.png",
      other: [{ rel: "manifest", url: "/site.webmanifest" }],
    },
    openGraph: {
      title,
      description,
      url: APP_URL,
      siteName: settings?.site_name || "Plickify Academy",
      locale: "en_US",
      images: settings?.og_image ? [{ url: settings.og_image }] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: settings?.og_image ? [settings.og_image] : undefined,
    },
    // No site-wide canonical here: a canonical of APP_URL would tell
    // search engines every page is the homepage. Each page sets its own.
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [contactSettings, aiSettings, settings] = await Promise.all([
    getContactSettings(),
    getAiAssistantSettings(),
    getSiteSettings(),
  ]);
  const ai = aiSettings.is_enabled
    ? {
        name: aiSettings.name,
        welcomeMessage: aiSettings.welcomeMessage,
        suggestedQuestions: aiSettings.suggestedQuestions,
      }
    : null;
  const siteName = settings?.site_name || "Plickify Academy";
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: APP_URL,
    ...(settings?.og_image ? { logo: settings.og_image } : {}),
  };

  return (
    <html lang="en" className={`${hindSiliguri.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ToastProvider>{children}</ToastProvider>
        <GlobalFloaters settings={contactSettings} ai={ai} />
      </body>
    </html>
  );
}