import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marlyse & Alfred — Our Wedding",
  description: "With joy in our hearts, we invite you to celebrate our wedding."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}