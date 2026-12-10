import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stocks — Investment App",
  description: "A 3-screen stock investment app UI",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
