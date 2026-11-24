import type { Metadata } from "next";
import "@/styles/globals.css";
import { catalogs } from "@/i18n/catalogs";
import { LanguageSwitcher } from "@/i18n/language-switcher";
import { LocaleProvider } from "@/i18n/locale-provider";
import { getRequestLocale } from "@/i18n/server";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return {
    title: catalogs[locale]["metadata.title"],
    description: catalogs[locale]["metadata.description"],
    icons: {
      icon: [
        { url: `${basePath}/favicon.svg`, type: "image/svg+xml" },
        { url: `${basePath}/favicon-32.png`, sizes: "32x32", type: "image/png" }
      ],
      shortcut: `${basePath}/favicon.ico`,
      apple: `${basePath}/apple-touch-icon.png`
    }
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getRequestLocale();
  return (
    <html lang={locale}>
      <body>
        <LocaleProvider initialLocale={locale}>
          <LanguageSwitcher />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
