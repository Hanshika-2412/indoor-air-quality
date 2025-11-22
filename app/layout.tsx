import "./globals.css";
import type { ReactNode } from "react";
import Header from "./components/Header"; // We'll create this component

export const metadata = {
  title: "Indoor Air Quality Monitoring",
  description: "Monitor temperature, humidity, CO₂, and PM2.5 in real-time",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}