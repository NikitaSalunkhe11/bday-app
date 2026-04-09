import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Happy Birthday Sarthya 🎉 | 25",
  description:
    "Happy Birthday Sarthya 🎉 – Celebrating 24 years of amazing journey and welcoming a new beginning at 25 ❤️",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Happy Birthday Sarthya 🎉 | 25",
    description:
      "Celebrating 24 years of amazing journey and welcoming a new beginning at 25 ❤️",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Birthday Sarthya 🎉 | 25",
    description:
      "Celebrating 24 years of amazing journey and welcoming a new beginning at 25 ❤️",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col selection:bg-fuchsia-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
