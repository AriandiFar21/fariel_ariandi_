'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Link from 'next/link'; // Import Link untuk navigasi antar halaman

export default function About() {
  
  // Inisialisasi animasi AOS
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
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">About Me</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
            Saya seorang Junior Web Developer & Desainer yang bersemangat mengubah ide menjadi solusi digital yang fungsional dan indah.
          </p>
        </div>
      </header>

      {/* === BIO SECTION === */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10 bg-white p-8 rounded-xl shadow-lg" data-aos="fade-right">
            <div className="flex-shrink-0">
              {/* Pastikan path gambar diawali garis miring '/' */}
              <img src="/image/20.png" alt="Profile Picture" className="w-48 h-48 object-cover rounded-full md:rounded-xl shadow-md transition-transform duration-300 hover:scale-105" />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Hello, I'm <span className="text-primary-blue"> Fariel Ariandi </span></h2>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
                Halo! Saya adalah seorang pengembang web yang bersemangat dengan fokus pada pembuatan pengalaman digital yang menarik dan fungsional. Saya suka memecahkan masalah kompleks dan selalu mencari cara baru untuk meningkatkan skill dan pengetahuan saya. Saya percaya bahwa kombinasi antara desain yang indah dan kode yang bersih adalah kunci untuk proyek yang sukses.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <span className="bg-primary-blue text-white text-sm font-medium px-4 py-2 rounded-full shadow-sm transition-transform duration-200 hover:scale-105">Frontend</span>
                <span className="bg-secondary-purple text-white text-sm font-medium px-4 py-2 rounded-full shadow-sm transition-transform duration-200 hover:scale-105">Backend</span>
                <span className="bg-accent-light-blue text-white text-sm font-medium px-4 py-2 rounded-full shadow-sm transition-transform duration-200 hover:scale-105">Tailwind CSS</span>
                <span className="bg-primary-blue text-white text-sm font-medium px-4 py-2 rounded-full shadow-sm transition-transform duration-200 hover:scale-105">Laravel</span>
                <span className="bg-secondary-purple text-white text-sm font-medium px-4 py-2 rounded-full shadow-sm transition-transform duration-200 hover:scale-105">JavaScript</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === PHILOSOPHY SECTION === */}
      <section className="py-16 max-w-6xl mx-auto px-4 mt-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12" data-aos="fade-down">Filosofi & Pendekatan Saya</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-8 rounded-xl shadow-lg text-center transform transition-transform duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay="100">
              <div className="flex justify-center items-center mb-4">
                <i className="fa-solid fa-pen-ruler text-primary-blue text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Desain UI/UX</h3>
              <p className="text-gray-700">
                Saya percaya desain bukan hanya soal tampilan, tapi juga soal pengalaman pengguna. Saya fokus membuat antarmuka yang bersih, intuitif, dan mudah digunakan.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center transform transition-transform duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay="200">
              <div className="flex justify-center items-center mb-4">
                <i className="fa-solid fa-code text-secondary-purple text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Frontend Development</h3>
              <p className="text-gray-700">
                Menerjemahkan desain menjadi kode yang hidup adalah keahlian saya. Saya menggunakan HTML, CSS, dan JavaScript modern untuk membangun website yang responsif dan cepat.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center transform transition-transform duration-300 hover:scale-105" data-aos="fade-up" data-aos-delay="300">
              <div className="flex justify-center items-center mb-4">
                <i className="fa-solid fa-database text-accent-light-blue text-4xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Backend Logic</h3>
              <p className="text-gray-700">
                Di balik layar, saya membangun logika yang kuat menggunakan PHP dan Laravel untuk memastikan aplikasi berjalan dengan aman, efisien, dan terukur.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* === EXPERIENCE SECTION === */}
      <section className="py-16 bg-white rounded-xl shadow-lg max-w-6xl mx-auto px-4 mt-16 xl:max-w-[100%]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12" data-aos="fade-down">Experience & Journey</h2>

          <div className="relative wrap overflow-hidden p-10 h-full">
            <div className="timeline-line hidden md:block"></div>
            
            <div className="mb-8 flex justify-between items-center w-full right" data-aos="fade-up">
              <div className="order-1 w-full md:w-5/12 timeline-item-left text-center md:text-right">
                <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 hover:scale-105">
                  <h3 className="text-xl font-semibold text-primary-blue">2022 - 2025</h3>
                  <p className="text-gray-900 text-lg font-medium mt-2">High School Student</p>
                  <p className="text-gray-600 text-md">SMK Multistudi Highschool Batam</p>
                  <p className="mt-3 text-gray-700">Mempelajari dasar-dasar ilmu pengetahuan alam dan mengembangkan minat dalam teknologi.</p>
                </div>
              </div>
              <div className="z-20 hidden md:flex items-center order-1 bg-primary-blue shadow-xl w-8 h-8 rounded-full"></div>
              <div className="order-1 w-full md:w-5/12"></div>
            </div>

            <div className="mb-8 flex justify-between items-center w-full left" data-aos="fade-up" data-aos-delay="100">
              <div className="order-1 w-full md:w-5/12"></div>
              <div className="z-20 hidden md:flex items-center order-1 bg-primary-blue shadow-xl w-8 h-8 rounded-full"></div>
              <div className="order-1 w-full md:w-5/12 timeline-item-right text-center md:text-left">
                <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 hover:scale-105">
                  <h3 className="text-xl font-semibold text-primary-blue">2024 - 2025</h3>
                  <p className="text-gray-900 text-lg font-medium mt-2">IT Support & Web dev intern</p>
                  <p className="text-gray-600 text-md">BPJS Ketenagakerjaan Nagoya</p>
                  <p className="mt-3 text-gray-700">Berpartisipasi dalam pengembangan Website inventaris kendaraan & Menjadi IT Support.</p>
                </div>
              </div>
            </div>

            <div className="mb-8 flex justify-between items-center w-full right" data-aos="fade-up" data-aos-delay="200">
              <div className="order-1 w-full md:w-5/12 timeline-item-left text-center md:text-right">
                <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 hover:scale-105">
                  <h3 className="text-xl font-semibold text-primary-blue">2025 - Sekarang</h3>
                  <p className="text-gray-900 text-lg font-medium mt-2">Freelance Web Developer</p>
                  <p className="text-gray-600 text-md">Self-Employed</p>
                  <p className="mt-3 text-gray-700">Membangun website kustom untuk klien, mulai dari situs portofolio hingga aplikasi e-commerce kecil.</p>
                </div>
              </div>
              <div className="z-20 hidden md:flex items-center order-1 bg-primary-blue shadow-xl w-8 h-8 rounded-full"></div>
              <div className="order-1 w-full md:w-5/12"></div>
            </div>
          </div>
        </div>
      </section>

      {/* === TECHNICAL SKILLS === */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12" data-aos="fade-down">Technical Skills</h2>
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tertarik untuk Kolaborasi?</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-xl mx-auto">
            Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang untuk menjadi bagian dari visi Anda.
          </p>
          {/* Link ini mengarah ke bagian contact di halaman Home */}
          <Link href="/#contact" className="btn-primary group inline-flex items-center">
            <span className="relative">Hubungi Saya</span>
          </Link>
        </div>
      </section>

    </main>
  );
}