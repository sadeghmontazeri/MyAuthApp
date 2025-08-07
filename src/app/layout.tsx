import { AuthProvider } from "@/context/AuthContext";
import "@/styles/globals.scss";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";

const myCustomFont = localFont({
  src: [
    {
      path: "../../public/fonts/IRANYekanX-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-custom",
  display: "swap",
});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Auth Dashboard App",
  description:
    "A simple authentication flow with Next.js, TypeScript, and SCSS",
  keywords: "authentication, dashboard, nextjs, typescript, scss",
  authors: [{ name: "Your Name" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={myCustomFont.variable}>
      <body className={myCustomFont.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
