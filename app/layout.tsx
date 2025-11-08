import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Secret of E-Commerce Nobel",
  description: "Master the secrets of successful e-commerce with our comprehensive course",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
