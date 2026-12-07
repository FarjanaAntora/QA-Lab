import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import ThemeProvider from "@/components/theme/ThemeProvider";
import FriendsWalk from "@/components/ui/FriendsWalk";
import { siteFacts } from "@/content/facts";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteFacts.homeTitle,
  description: siteFacts.homeDescription,
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: absoluteUrl("/"),
    siteName: "THE QA LAB",
    title: siteFacts.homeTitle,
    description: siteFacts.homeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteFacts.homeTitle,
    description: siteFacts.homeDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Nav />
          {children}
          <FriendsWalk />
        </ThemeProvider>
      </body>
    </html>
  );
}
