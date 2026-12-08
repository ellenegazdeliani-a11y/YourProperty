import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YourProperty — Find a place in Georgia",
  description: "Browse homes and apartments for sale or rent across Georgia.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ka">
      <body>{children}</body>
    </html>
  );
}
