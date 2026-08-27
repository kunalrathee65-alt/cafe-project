import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "../components/CartProvider";

export const metadata: Metadata = {
  title: "Beam & Brew | Coffee House",
  description:
    "Specialty coffee, fresh bakery and memorable moments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}