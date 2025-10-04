import { Jost } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // choose weights you need
});

export const metadata = {
  title: "limo_website",
  description: "Car booking application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${jost.className} antialiased`}>
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
