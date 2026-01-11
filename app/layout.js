import { Castoro_Titling, Geist_Mono } from "next/font/google";
import "./globals.css";

const castoro = Castoro_Titling({
  variable: "--font-castoro",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Blog site",
  description: "A page to share views",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${castoro.variable} ${geistMono.variable} antialiased bg-white`}
      >
        {children}
      </body>
    </html>
  );
}
