import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import WhatsAppButton from "@/Components/WhatsAppButton";
import LoadingProvider from "@/Components/LoadingProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "4Vision Technologies | Building Digital Products",
  description:
    "Premium Flutter apps, web platforms, and backend systems by 4Vision Technologies — Bahawalpur-based partners for businesses worldwide.",
  icons: {
    icon: [
      { url: "/favicon-32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png?v=2", sizes: "16x16", type: "image/png" },
      { url: "/favicon-512.png?v=2", sizes: "512x512", type: "image/png" },
      { url: "/logo-icon.png?v=2", type: "image/png" },
    ],
    shortcut: "/favicon-32.png?v=2",
    apple: "/apple-touch-icon.png?v=2",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} antialiased font-body`}
      >
        <LoadingProvider>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
        </LoadingProvider>
      </body>
    </html>
  );
}
