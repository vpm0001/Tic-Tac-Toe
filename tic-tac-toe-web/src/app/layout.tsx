import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Tic Tac Toe | Futuristic Gaming Interface",
  description: "A high-end, immersive Tic Tac Toe experience with advanced Minimax AI, glassmorphism UI, and smooth animations.",
  keywords: ["Tic Tac Toe", "Minimax AI", "React Game", "Next.js", "Framer Motion", "Gaming UI"],
  authors: [{ name: "Gemini CLI" }],
  openGraph: {
    title: "Premium Tic Tac Toe",
    description: "Immersive Tic Tac Toe with Advanced AI",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#030305",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#030305] text-white">
        {children}
      </body>
    </html>
  );
}
