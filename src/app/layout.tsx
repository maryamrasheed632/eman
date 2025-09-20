import { JSX } from "react";
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Greenfield School",
  description: "Official website of Greenfield School",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <header className="bg-blue-900 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Greenfield School</h1>
          <nav className="space-x-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        {/* Page Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center p-4 mt-10">
          © {new Date().getFullYear()} Greenfield School. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
