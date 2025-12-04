import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kwara State Result Management System | PBResult Portal",
  description:
    "Streamlining academic record management for schools across Kwara State. Check your results, access academic information, and stay connected through PBResult.",
  keywords:
    "Kwara State, Result Management, PBResult, student results, academic portal, secondary school, education, Kwara State Education",
  authors: [{ name: "Kwara State Ministry of Education" }],
  openGraph: {
    title: "Kwara State Result Management System | PBResult Portal",
    description:
      "Streamlining academic record management for schools across Kwara State. Check your results and access academic information.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
