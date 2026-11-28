import type { Metadata } from "next";
import { JetBrains_Mono, Nunito } from "next/font/google";
import { CloudflareAnalytics } from "@/components/analytics";
import { SiteFooter, SiteHeader } from "@/components/layout";
import { rootMetadata } from "@/lib/metadata";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <CloudflareAnalytics />
      </body>
    </html>
  );
}
