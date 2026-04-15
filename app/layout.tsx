import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DISN Waitlist - Digital Innovation Support Network",
  description: "Join the waitlist for the DISN National Digital Innovation Portal",
  icons: {
    icon: "IMG-20260414-WA0042_024908-removebg-preview.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
