import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";

import "./globals.css";

import { ThemeProvider } from "@/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { Suspense } from "react";
import Loader from "@/components/loader";
import { ErrorFallback } from "@/components/error-fallback";
import { ErrorBoundary } from "react-error-boundary";

export const metadata: Metadata = {
  //metadataBase: new URL(process.env.APP_URL),
  title: "CYBÈLE",
  description: ""
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={GeistSans.className}>
        
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            themes={["light", "dark"]}>
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              <Suspense fallback={<Loader />}>
                {children}
              </Suspense>
            </ErrorBoundary>
            <Toaster />
          </ThemeProvider>
        
      </body>
    </html>
  );
}
