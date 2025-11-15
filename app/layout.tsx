import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhogapuram Plots - VMRDA Approved Gated Community",
  description: "Exclusive gated community plots near Bhogapuram International Airport. VMRDA approved, NH-16 highway plots from ₹18,500/sq. yard.",
  keywords: "Bhogapuram plots, VMRDA approved, Visakhapatnam real estate, Bhogapuram Airport plots, gated community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
