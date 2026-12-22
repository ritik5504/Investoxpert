import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";
import BrandLogo from "@/components/BrandLogo";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });

export const metadata: Metadata = { title: "InvestoXpert | India’s Real Estate Partner", description: "Find and invest in property across India." };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        {children}
        <footer><div className="wrap grid four">
          <div><BrandLogo className="footer-brand" /><p>InvestoXpert is one of the fastest growing companies in real estate, offering comprehensive solutions to customers.</p></div>
          <div><h3>Contact Us</h3><p>C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301</p><p>Call us: 9880083870</p><p>Mail us: info@investoxpert.com</p></div>
          <div><h3>Company</h3><p>Home<br />Careers<br />About Us<br />Contact Us</p></div>
          <div><h3>Resources</h3><p>Privacy Policy<br />Blog</p></div>
        </div></footer>
      </body>
    </html>
  );
}
