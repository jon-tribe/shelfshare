import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import DesktopNav from "@/components/DesktopNav";

export const metadata: Metadata = {
  title: "ShelfSwap — Your Digital Neighborhood Bookshelf",
  description: "Swap, sell, and discover books in your neighborhood. Join the community of local readers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="noise-overlay">
        <DesktopNav />
        <main className="pb-20 md:pb-0 min-h-screen">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
