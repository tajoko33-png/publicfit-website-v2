import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PublicFit Outdoor Solutions",
  description:
    "Premium outdoor gym solutions for councils, schools, workplaces, resorts and community spaces across Australia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
