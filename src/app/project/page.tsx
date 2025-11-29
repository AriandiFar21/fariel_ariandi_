"use client";

import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import ProjectModal from "../../components/ProjectModal"; // Path naik 2 level

// 1. Definisi Tipe Data (Best Practice)
interface ProjectType {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  link: string;
}

const allProjects: ProjectType[] = [
  {
    id: 1,
    image: "/image/BPJS 1.png",
    category: "WEB DEVELOPMENT",
    title: "Website Inventaris Kendaraan",
    description:
      "Sistem manajemen inventaris berbasis web untuk mempermudah karyawan dalam peminjaman dan pendataan kendaraan operasional kantor secara digital.",
    technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    link: "#",
  },
  {
    id: 2,
    image: "/image/Desktop Screenshot 2025.07.19 - 14.24.50.60.png",
    category: "E-COMMERCE",
    title: "Music Gear Store",
    description:
      "Platform e-commerce modern untuk penjualan alat musik. Dilengkapi fitur keranjang belanja, katalog produk interaktif, dan desain responsif.",
    technologies: ["Vue.js", "Laravel", "MySQL", "Tailwind CSS"],
    link: "#",
  },
  {
    id: 3,
    image: "/image/Porto.png",
    category: "PORTFOLIO",
    title: "Personal Portfolio V1",
    description:
      "Website portofolio pribadi yang dirancang untuk menampilkan showcase proyek dan perjalanan karir saya. Dibangun dengan fokus pada performa dan animasi halus.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "AOS"],
    link: "#",
  },
  {
    id: 4,
    image: "/image/Jobseeker.png",
    category: "UI/UX DESIGN",
    title: "JobSeeker App Design",
    description:
      "Prototipe aplikasi pencarian kerja (Job Portal). Fokus pada User Experience (UX) yang memudahkan pelamar menemukan pekerjaan impian mereka.",
    technologies: ["Figma", "Prototyping", "User Research"],
    link: "https://www.figma.com/",
  },
];

export default function Project() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(
    null
  );

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const handleOpenModal = (project: ProjectType) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <main className="overflow-x-hidden bg-gray-50 min-h-screen">
      {/* === HEADER SECTION === */}
      <header
        className="py-20 mt-10 rounded-b-[3rem] bg-white shadow-sm mb-16"
        data-aos="fade-down"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-primary-blue font-bold tracking-wider uppercase text-sm mb-2 block">
            Portfolio
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Featured <span className="text-primary-blue">Projects</span>
          </h1>
          <p
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Koleksi karya terbaik yang menggabungkan logika pemrograman yang kuat
            dengan desain antarmuka yang estetis dan fungsional.
          </p>
        </div>
      </header>

      {/* === PROJECT GRID === */}
      <section className="pb-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {allProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300 z-10"></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 right-4 z-20">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-blue transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-3 text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack Tags (Fixed Visibility) */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 4).map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold text-primary-blue bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <div className="mt-auto border-t border-gray-100 pt-6">
                  <button
                    onClick={() => handleOpenModal(project)}
                    className="w-full flex items-center justify-between text-gray-700 hover:text-primary-blue font-semibold group/btn transition-colors"
                  >
                    <span>View Case Study</span>
                    <span className="bg-gray-50 group-hover/btn:bg-primary-blue group-hover/btn:text-white w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover/btn:translate-x-2">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === CTA SECTION === */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div
          className="max-w-4xl mx-auto px-4 text-center"
          data-aos="zoom-in"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Tertarik Berkolaborasi?
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">
            Saya selalu terbuka untuk proyek baru. Mari diskusikan ide Anda dan
            ciptakan sesuatu yang luar biasa bersama.
          </p>
          <Link
            href="/contact" // Mengarah ke halaman contact yang baru kita rapikan
            className="inline-flex items-center justify-center bg-primary-blue hover:bg-secondary-purple text-white font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Hubungi Saya
          </Link>
        </div>
      </section>

      {/* === MODAL COMPONENT === */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={selectedProject}
      />
    </main>
  );
}