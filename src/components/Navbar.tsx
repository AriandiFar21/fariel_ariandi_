'use client'; // Wajib karena ada interaksi klik

import { useState } from 'react';
import Link from 'next/link'; // Kita pakai Link, bukan <a> agar loading instan

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-5 md:mt-[40px] bg-white max-w-5xl w-full mx-auto rounded-4xl px-4 sm:px-6 py-3 min-h-[10px] shadow-lg sticky top-0 z-50">
      <div className="relative">
        <nav className="relative flex items-center justify-between sm:h-10 md:justify-center">
          
          {/* Menu Kiri Desktop */}
          <div className="flex items-center flex-1 md:absolute md:inset-y-0 md:left-0">
            <ul className="hidden md:flex md:space-x-10 list-none">
              <li><Link href="/" className="text-base font-semibold text-gray-700 hover:text-secondary-purple nav-item-hover">Home</Link></li>
              <li><Link href="/about" className="text-base font-semibold text-gray-700 hover:text-secondary-purple nav-item-hover">About</Link></li>
              <li><Link href="/service" className="text-base font-semibold text-gray-700 hover:text-secondary-purple nav-item-hover">Service</Link></li>
            </ul>
          </div>

          {/* Logo Tengah / Kiri Mobile */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <Link href="/">
              <span className="text-primary-blue font-bold text-xl">Fariel Ariandi</span>
            </Link>
            
            {/* Tombol Hamburger Mobile */}
            <div className="flex items-center -mr-2 md:hidden">
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 text-gray-600 bg-gray-50 rounded-md hover:text-primary-blue hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-blue"
              >
                <span className="sr-only">Open main menu</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Menu Kanan Desktop */}
          <div className="hidden md:absolute md:flex md:items-center md:justify-end md:inset-y-0 md:right-0">
            <ul className="hidden md:flex md:space-x-10 list-none">
              <li><Link href="#" className="text-base font-semibold text-gray-700 hover:text-secondary-purple nav-item-hover">Resume</Link></li>
              <li><Link href="/project" className="text-base font-semibold text-gray-700 hover:text-secondary-purple nav-item-hover">Project</Link></li>
              <li><Link href="/contact" className="text-base font-semibold text-gray-700 hover:text-secondary-purple nav-item-hover">Contact</Link></li>
            </ul>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        <div className={`absolute top-full inset-x-0 p-2 transition-all transform origin-top duration-300 ease-in-out md:hidden z-40 ${isOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}>
          <div className="rounded-lg shadow-xl bg-white ring-1 ring-black ring-opacity-5">
            <div className="px-5 pt-4 pb-6">
              <nav className="grid gap-y-4">
                <Link href="/" className="text-base font-semibold text-gray-700 hover:text-secondary-purple">Home</Link>
                <Link href="/about" className="text-base font-semibold text-gray-700 hover:text-secondary-purple">About</Link>
                <Link href="/service" className="text-base font-semibold text-gray-700 hover:text-secondary-purple">Service</Link>
                <Link href="#" className="text-base font-semibold text-gray-700 hover:text-secondary-purple">Resume</Link>
                <Link href="/project" className="text-base font-semibold text-gray-700 hover:text-secondary-purple">Project</Link>
                <Link href="/contact" className="text-base font-semibold text-gray-700 hover:text-secondary-purple">Contact</Link>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}