import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tools.insiderlawyers.com"),
  title: {
    default: "Insider Lawyers Tools",
    template: "%s | Insider Lawyers Tools",
  },
  description:
    "Free legal tools from Insider Lawyers — calculators and guides built for injured clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-neutral-900">
        {children}
      </body>
    </html>
  );
}
