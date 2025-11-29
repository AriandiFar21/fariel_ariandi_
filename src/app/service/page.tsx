'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Link from 'next/link'; // Jangan lupa import Link

export default function Service() {

  // Inisialisasi AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-back',
    });
  }, []);

  return (
    <main className="overflow-x-hidden">
      
      {/* === HEADER SECTION === */}
      <header className="py-16 mt-16 rounded-xl max-w-6xl mx-auto xl:max-w-[100%]" data-aos="fade-down">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">Layanan & Jasa</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
            Solusi digital yang saya tawarkan, dari ide hingga menjadi produk jadi yang fungsional, menarik, dan siap pakai.
          </p>
        </div>
      </header>

      {/* === SERVICES OFFERED === */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12" data-aos="fade-down">Apa yang Saya Tawarkan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-8 rounded-xl shadow-lg text-center transform transition-transform duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay="100">
              <div className="flex justify-center items-center mb-4">
                <i className="fa-solid fa-palette text-primary-blue text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Desain UI/UX</h3>
              <p className="text-gray-700">
                Merancang antarmuka yang modern, bersih, dan intuitif menggunakan Figma. Fokus pada pengalaman pengguna (UX) yang menyenangkan dan fungsional.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center transform transition-transform duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay="200">
              <div className="flex justify-center items-center mb-4">
                <i className="fa-solid fa-desktop text-secondary-purple text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Frontend Development</h3>
              <p className="text-gray-700">
                Mengubah desain statis (Figma/PSD) menjadi website interaktif dan responsif menggunakan HTML, CSS, JavaScript, dan Tailwind CSS.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center transform transition-transform duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay="300">
              <div className="flex justify-center items-center mb-4">
                <i className="fa-solid fa-server text-accent-light-blue text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Backend Development</h3>
              <p className="text-gray-700">
                Membangun fondasi aplikasi yang kuat, aman, dan scalable. Berpengalaman dengan PHP dan framework Laravel untuk membuat sistem manajemen konten (CMS) kustom.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* === WORK PROCESS === */}
      <section className="py-16 bg-white rounded-xl shadow-lg max-w-6xl mx-auto px-4 mt-16 xl:max-w-[100%]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12" data-aos="fade-down">Proses Kerja Saya</h2>
          
          <div className="relative max-w-5xl mx-auto">
            {/* Garis horizontal background */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-200 z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
              
              <div className="flex flex-col items-center text-center" data-aos="fade-up" data-aos-delay="100">
                <div className="flex items-center justify-center w-24 h-24 bg-primary-blue bg-opacity-10 rounded-full border-4 border-white shadow-lg mb-4">
                  <i className="fa-solid fa-comments text-primary-blue text-4xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">1. Diskusi & Discovery</h3>
                <p className="text-gray-700">Memahami visi, tujuan, dan kebutuhan spesifik proyek Anda untuk menyusun strategi terbaik.</p>
              </div>
              
              <div className="flex flex-col items-center text-center" data-aos="fade-up" data-aos-delay="200">
                <div className="flex items-center justify-center w-24 h-24 bg-secondary-purple bg-opacity-10 rounded-full border-4 border-white shadow-lg mb-4">
                  <i className="fa-solid fa-pen-ruler text-secondary-purple text-4xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">2. Desain & Prototyping</h3>
                <p className="text-gray-700">Membuat wireframe dan mockup high-fidelity di Figma untuk visualisasi sebelum proses coding.</p>
              </div>
              
              <div className="flex flex-col items-center text-center" data-aos="fade-up" data-aos-delay="300">
                <div className="flex items-center justify-center w-24 h-24 bg-accent-light-blue bg-opacity-10 rounded-full border-4 border-white shadow-lg mb-4">
                  <i className="fa-solid fa-code text-accent-light-blue text-4xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">3. Pengembangan</h3>
                <p className="text-gray-700">Proses coding, baik frontend maupun backend, dengan standar kode bersih dan efisien.</p>
              </div>
              
              <div className="flex flex-col items-center text-center" data-aos="fade-up" data-aos-delay="400">
                <div className="flex items-center justify-center w-24 h-24 bg-primary-blue bg-opacity-10 rounded-full border-4 border-white shadow-lg mb-4">
                  <i className="fa-solid fa-rocket text-primary-blue text-4xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">4. Peluncuran & Support</h3>
                <p className="text-gray-700">Deploy aplikasi ke server, melakukan testing final, dan memberikan dukungan pasca-peluncuran.</p>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* === TECH STACK === */}
      <section className="py-16 max-w-6xl mx-auto px-4 mt-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12" data-aos="fade-down">Teknologi Utama Saya</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 justify-items-center">

            <div className="flex flex-col items-center p-4 transition-transform duration-300 hover:scale-105" data-aos="zoom-in">
              <i className="devicon-html5-plain colored text-6xl"></i>
              <p className="mt-3 text-lg font-medium text-gray-800">HTML5</p>
            </div>
            <div className="flex flex-col items-center p-4 transition-transform duration-300 hover:scale-105" data-aos="zoom-in" data-aos-delay="50">
              <i className="devicon-css3-plain colored text-6xl"></i>
              <p className="mt-3 text-lg font-medium text-gray-800">CSS3</p>
            </div>
            <div className="flex flex-col items-center p-4 transition-transform duration-300 hover:scale-105" data-aos="zoom-in" data-aos-delay="100">
              <i className="devicon-javascript-plain colored text-6xl"></i>
              <p className="mt-3 text-lg font-medium text-gray-800">JavaScript</p>
            </div>
            <div className="flex flex-col items-center p-4 transition-transform duration-300 hover:scale-105" data-aos="zoom-in" data-aos-delay="150">
              <i className="devicon-php-plain colored text-6xl"></i>
              <p className="mt-3 text-lg font-medium text-gray-800">PHP</p>
            </div>
            <div className="flex flex-col items-center p-4 transition-transform duration-300 hover:scale-105" data-aos="zoom-in" data-aos-delay="200">
              <i className="devicon-laravel-plain colored text-6xl"></i>
              <p className="mt-3 text-lg font-medium text-gray-800">Laravel</p>
            </div>
            <div className="flex flex-col items-center p-4 transition-transform duration-300 hover:scale-105" data-aos="zoom-in" data-aos-delay="250">
              <i className="devicon-tailwindcss-plain colored text-6xl"></i>
              <p className="mt-3 text-lg font-medium text-gray-800">Tailwind CSS</p>
            </div>
            <div className="flex flex-col items-center p-4 transition-transform duration-300 hover:scale-105" data-aos="zoom-in" data-aos-delay="300">
              <i className="devicon-figma-plain colored text-6xl"></i>
              <p className="mt-3 text-lg font-medium text-gray-800">Figma</p>
            </div>
            <div className="flex flex-col items-center p-4 transition-transform duration-300 hover:scale-105" data-aos="zoom-in" data-aos-delay="350">
              <i className="devicon-git-plain colored text-6xl"></i>
              <p className="mt-3 text-lg font-medium text-gray-800">Git</p>
            </div>
          </div>
        </div>
      </section>

      {/* === CALL TO ACTION === */}
      <section className="py-16 max-w-6xl mx-auto px-4 mt-16">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-12 text-center" data-aos="zoom-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Siap Memulai Proyek Anda?</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-xl mx-auto">
            Jika Anda memiliki ide yang ingin diwujudkan, jangan ragu untuk menghubungi saya. Mari kita diskusikan!
          </p>
          {/* Link ke halaman Home bagian Contact */}
          <Link href="/#contact" className="btn-primary group inline-flex items-center">
            <span className="relative">Hubungi Saya</span>
          </Link>
        </div>
      </section>

    </main>
  );
}