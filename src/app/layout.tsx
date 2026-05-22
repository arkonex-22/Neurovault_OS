import "./globals.css";
import { ReactNode } from "react";
import CommandProvider from "@/components/Commandprovider";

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
