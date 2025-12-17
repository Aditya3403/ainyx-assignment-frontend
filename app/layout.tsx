import { QueryProvider } from "@/providers/QueryProvider";
import "./globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <QueryProvider>
      <body className="h-screen overflow-hidden">{children}</body>
      </QueryProvider>
    </html>
  );
}
