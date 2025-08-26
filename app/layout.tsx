import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const redaction = localFont({
  src: [
    {
      path: "./fonts/Redaction_35-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Redaction-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-redaction",
});

export const metadata: Metadata = {
  title: "Christopher Wright | Portfolio",
  description: "Personal developer portfolio for Christopher Wright",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={redaction.variable}>
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
