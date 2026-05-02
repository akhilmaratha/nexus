import "./globals.css";

export const metadata = {
  title: "Nexus",
  description: "Professional online learning platform built with Next.js App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-900">{children}</body>
    </html>
  );
}
