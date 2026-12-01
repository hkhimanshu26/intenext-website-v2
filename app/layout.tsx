import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Intenext | Technology & Digital Solutions",
    template: "%s | Intenext",
  },
  description:
    "Intenext delivers technology and digital solutions across web, software, digital growth and e-governance.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}