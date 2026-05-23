import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import CommandProvider from "@/components/Commandprovider";

export const metadata: Metadata = {
  title: {
    default: "NeuroVault_OS",
    template: "%s | NeuroVault_OS",
  },
  description:
    "AI-native study operating system for notes, tasks, collections, and focused learning workflows.",
  applicationName: "NeuroVault_OS",
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "NeuroVault_OS",
    description:
      "AI-native study operating system for notes, tasks, collections, and focused learning workflows.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050713",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <CommandProvider>
          {children}
        </CommandProvider>
      </body>
    </html>
  );
}
