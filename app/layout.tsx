import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BRIQ Foundation",
  description:
    "BRIQ Foundation — Real estate land & property consulting in Chennai, India. Privacy Policy for WhatsApp Business communications.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "BRIQ Foundation — Privacy Policy",
    description:
      "Privacy Policy for BRIQ Foundation WhatsApp Business communications. Real estate land & property consulting in Chennai, India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
