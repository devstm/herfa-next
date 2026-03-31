import type { Metadata } from "next";
import { Toaster } from "sonner";
import { I18nProvider } from "@/components/i18n-provider";
import "./globals.css";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "Herfa | حرفة",
  description: "A marketplace connecting clients with skilled craftspeople",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="antialiased">
        <I18nProvider>{children}</I18nProvider>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
