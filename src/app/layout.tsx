import type { Metadata } from "next";
import { Inter } from "next/font/google"; 
import "./globals.css";
import Navbar from "../components/Navbar"; 

// HAPUS baris import simple-icons yang tadi error
// import "simple-icons/font/simple-icons.min.css"; <--- HAPUS INI

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fariel Ariandi - Portofolio",
  description: "Portofolio Fariel Ariandi - Web Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* === SOLUSI: Pasang Link CDN Simple Icons di sini === */}
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/simple-icons@v11/font/simple-icons.min.css" />
        
        {/* Devicon CDN */}
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
        
        {/* FontAwesome CDN */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" />
        
        {/* AOS CSS */}
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
      </head>
      <body className={inter.className}>
        <div className="">
            
          <Navbar />

          {children}

          <footer className="bg-primary-blue py-10 mt-16 text-white">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <h3 className="text-3xl font-bold mb-4">Fariel Ariandi</h3>
                <p className="text-md text-primary-blue-200 opacity-80 mb-6 max-w-2xl mx-auto">
                    Terima kasih telah berkunjung! Saya selalu terbuka untuk kolaborasi menarik dan proyek baru.
                </p>
                
                {/* Social Icons Placeholder */}
                <div className="flex justify-center space-x-6 mb-8">
                   {/* Nanti kita isi icon di sini */}
                </div>

                <p className="text-sm text-primary-blue-200 opacity-70">
                    &copy; {new Date().getFullYear()} Fariel Ariandi. All rights reserved.
                </p>
            </div>
          </footer>
        
        </div>
      </body>
    </html>
  );
}