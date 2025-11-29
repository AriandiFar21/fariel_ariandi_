"use client";

import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Import style AOS
import Link from "next/link";
import ProjectModal from "../components/ProjectModal"; // Pastikan path ini benar

// Definisi tipe data agar TypeScript senang
interface ProjectType {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  link: string;
}

const projectsData: ProjectType[] = [
  {
    id: 1,
    image: "/image/BPJS 1.png", // Tambahkan '/' di depan
    category: "WEB",
    title: "Website Inventaris Kendaraan",
    description:
      "Website ini ditujukan agar dapat mempermudah karyawan untuk meminjam kendaraan & mempermudah pendataan kendaraan.",
    technologies: ["Laravel", "PHP", "JavaScript", "MySQL", "TailwindCSS"],
    link: "#",
  },
  {
    id: 2,
    image: "/image/Desktop Screenshot 2025.07.19 - 14.24.50.60.png",
    category: "WEB",
    title: "Music Website Ecommerce",
    description:
      "Sebuah tampilan website yang ditujukan agar dapat mempermudah jualan seseorang.",
    technologies: ["Laravel", "PHP", "Vue.js", "MySQL"],
    link: "#",
  },
];

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(
    null
  );

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-back",
    });
  }, []);

  const handleOpenModal = (project: ProjectType) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <main className="overflow-x-hidden">
      {/* === HERO SECTION === */}
      <section
        className="mt-[50px] overflow-x-hidden text-center py-10 px-4 max-w-xl xl:max-w-[100%] mx-auto"
        data-aos="fade-up"
      >
        <a
          href="#featured-projects"
          className="btn-primary group inline-flex items-center"
        >
          <span className="relative">Hello :)</span>
        </a>
        <h1 className="text-4xl md:text-5xl font-bold mt-8 text-gray-900 leading-tight">
          I’m <span className="text-primary-blue">Fariel Ariandi</span>,
          <br className="hidden md:block" />
          Junior Web Developer & Web Designer
        </h1>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-[2fr_3fr_2fr] gap-8 max-w-6xl mx-auto items-center">
          <div
            className="text-xl md:text-2xl italic px-4 md:px-0 text-gray-700"
            data-aos="fade-right"
          >
            “Saya adalah lulusan baru yang berdedikasi, bersemangat, dan
            memiliki keinginan kuat untuk berkembang dalam dunia profesional.”
          </div>

          <div
            className="flex flex-col items-center relative"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            <div className="circle-bg absolute z-0"></div>
            <img
              src="/image/20.png"
              alt="Profile"
              className="w-full max-w-[400px] md:max-w-[550px] relative z-10 -mb-8 drop-shadow-xl"
            />

            <div className="flex flex-col sm:flex-row gap-3 mt-[-15px] z-20">
              <a href="#featured-projects" className="btn-primary group">
                <span className="relative">Portofolio</span>
              </a>
              <a href="#contact" className="btn-secondary group">
                <span className="relative">Hire Me</span>
              </a>
            </div>
          </div>

          <div className="text-center md:text-right" data-aos="fade-left">
            <div className="text-accent-light-blue text-2xl mb-2">★★★★★</div>
            <h2 className="text-4xl font-bold text-gray-900">2 Years</h2>
            <p className="text-xl text-gray-600">Experience</p>
          </div>
        </div>
      </section>

      {/* === EXPERIENCE SECTION === */}
      <section className="py-16 bg-white rounded-xl shadow-lg max-w-6xl mx-auto px-4 mt-16 xl:max-w-[100%]">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12"
            data-aos="fade-down"
          >
            Experience & Skills
          </h2>

          <div className="relative wrap overflow-hidden p-4 md:p-10 h-full">
            <div className="timeline-line hidden md:block"></div>

            {/* Timeline Item 1 */}
            <div
              className="mb-8 flex flex-col md:flex-row justify-between items-center w-full right"
              data-aos="fade-up"
            >
              <div className="order-1 w-full md:w-5/12 timeline-item-left text-center md:text-right">
                <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 hover:scale-105 border border-gray-100">
                  <h3 className="text-xl font-semibold text-primary-blue">
                    2022 - 2025
                  </h3>
                  <p className="text-gray-900 text-lg font-medium mt-2">
                    High School Student
                  </p>
                  <p className="text-gray-600 text-md">
                    SMK Multistudi Highschool Batam
                  </p>
                  <p className="mt-3 text-gray-700 text-sm">
                    Mempelajari dasar-dasar ilmu pengetahuan alam dan
                    mengembangkan minat dalam teknologi.
                  </p>
                </div>
              </div>
              <div className="z-20 hidden md:flex items-center order-1 bg-primary-blue shadow-xl w-8 h-8 rounded-full border-4 border-white"></div>
              <div className="order-1 w-full md:w-5/12"></div>
            </div>

            {/* Timeline Item 2 */}
            <div
              className="mb-8 flex flex-col md:flex-row justify-between items-center w-full left"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="order-1 w-full md:w-5/12"></div>
              <div className="z-20 hidden md:flex items-center order-1 bg-primary-blue shadow-xl w-8 h-8 rounded-full border-4 border-white"></div>
              <div className="order-1 w-full md:w-5/12 timeline-item-right text-center md:text-left">
                <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 hover:scale-105 border border-gray-100">
                  <h3 className="text-xl font-semibold text-primary-blue">
                    2024 - 2025
                  </h3>
                  <p className="text-gray-900 text-lg font-medium mt-2">
                    IT Support & Web Dev Intern
                  </p>
                  <p className="text-gray-600 text-md">
                    BPJS Ketenagakerjaan Nagoya
                  </p>
                  <p className="mt-3 text-gray-700 text-sm">
                    Berpartisipasi dalam pengembangan Website inventaris
                    kendaraan & Menjadi IT Support.
                  </p>
                </div>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div
              className="mb-8 flex flex-col md:flex-row justify-between items-center w-full right"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="order-1 w-full md:w-5/12 timeline-item-left text-center md:text-right">
                <div className="bg-white rounded-xl shadow-lg p-6 transition-transform duration-300 hover:scale-105 border border-gray-100">
                  <h3 className="text-xl font-semibold text-primary-blue">
                    2025 - Sekarang
                  </h3>
                  <p className="text-gray-900 text-lg font-medium mt-2">
                    Freelance Web Developer
                  </p>
                  <p className="text-gray-600 text-md">Self-Employed</p>
                  <p className="mt-3 text-gray-700 text-sm">
                    Membangun website kustom untuk klien mulai dari portofolio
                    hingga toko online.
                  </p>
                </div>
              </div>
              <div className="z-20 hidden md:flex items-center order-1 bg-primary-blue shadow-xl w-8 h-8 rounded-full border-4 border-white"></div>
              <div className="order-1 w-full md:w-5/12"></div>
            </div>
          </div>
        </div>
      </section>

      {/* === SKILLS SECTION === */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12"
            data-aos="fade-down"
          >
            Technical Skills
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 justify-items-center">
            {/* Skill Items */}
            <div
              className="flex flex-col items-center p-4 hover:scale-110 transition-transform duration-300"
              data-aos="zoom-in"
            >
              <i className="devicon-html5-plain colored text-6xl drop-shadow-md"></i>
              <p className="mt-3 text-lg font-medium text-gray-700">HTML5</p>
            </div>
            <div
              className="flex flex-col items-center p-4 hover:scale-110 transition-transform duration-300"
              data-aos="zoom-in"
              data-aos-delay="50"
            >
              <i className="devicon-css3-plain colored text-6xl drop-shadow-md"></i>
              <p className="mt-3 text-lg font-medium text-gray-700">CSS3</p>
            </div>
            <div
              className="flex flex-col items-center p-4 hover:scale-110 transition-transform duration-300"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              <i className="devicon-javascript-plain colored text-6xl drop-shadow-md"></i>
              <p className="mt-3 text-lg font-medium text-gray-700">
                JavaScript
              </p>
            </div>
            <div
              className="flex flex-col items-center p-4 hover:scale-110 transition-transform duration-300"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <i className="devicon-php-plain colored text-6xl drop-shadow-md"></i>
              <p className="mt-3 text-lg font-medium text-gray-700">PHP</p>
            </div>
            <div
              className="flex flex-col items-center p-4 hover:scale-110 transition-transform duration-300"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <i className="devicon-laravel-plain colored text-6xl drop-shadow-md"></i>
              <p className="mt-3 text-lg font-medium text-gray-700">Laravel</p>
            </div>
            <div
              className="flex flex-col items-center p-4 hover:scale-110 transition-transform duration-300"
              data-aos="zoom-in"
              data-aos-delay="250"
            >
              <i className="devicon-tailwindcss-plain colored text-6xl drop-shadow-md"></i>
              <p className="mt-3 text-lg font-medium text-gray-700">Tailwind</p>
            </div>
          </div>
        </div>
      </section>

      {/* === FEATURED PROJECTS SECTION === */}
      <section
        id="featured-projects"
        className="bg-white py-16 rounded-xl shadow-lg max-w-6xl mx-auto px-4 mt-16 xl:max-w-[100%]"
      >
        <div className="container max-w-7xl mx-auto">
          <div className="text-center mb-12" data-aos="fade-down">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600">
              A selection of my recent work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {projectsData.map((project, index) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-gray-100"
                data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="mb-auto">
                    <span className="text-xs font-bold tracking-wider text-primary-blue bg-blue-50 px-3 py-1 rounded-full mb-3 inline-block">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* === FIX FONT TAGS === */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs font-medium text-primary-blue bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenModal(project)}
                    className="text-primary-blue hover:text-secondary-purple font-semibold flex items-center group cursor-pointer mt-2 transition-colors"
                  >
                    View Project
                    <span className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center" data-aos="zoom-in" data-aos-delay="300">
            <Link
              href="/project"
              className="bg-primary-blue hover:bg-secondary-purple text-white font-bold py-3 px-8 rounded-full transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              View All Projects <span className="ml-2">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* === CONTACT SECTION (DIPERBAIKI) === */}
      <section className="py-16 max-w-6xl mx-auto px-4" id="contact">
        <div className="max-w-7xl mx-auto bg-white shadow-2xl rounded-2xl p-8 md:p-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Kiri: Info */}
            <div data-aos="fade-right" className="space-y-8">
              <div>
                <h3 className="text-3xl font-extrabold text-gray-900 mb-2">
                  Get In Touch
                </h3>
                <p className="text-gray-600">
                  Punya ide besar atau butuh bantuan mengembangkan website?
                  Hubungi saya!
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">
                    Location
                  </p>
                  <p className="text-lg text-gray-800 font-medium">
                    Batam, Riau Island
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:farielariandi07@gmail.com"
                    className="text-lg text-primary-blue font-medium hover:text-secondary-purple transition-colors"
                  >
                    farielariandi07@gmail.com
                  </a>
                </div>

                <div className="flex space-x-4">
                  <a
                    href="https://github.com/AriandiFar21"
                    target="_blank"
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#1877F2] hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/fariel-ariandi-871893369"
                    target="_blank"
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#0A66C2] hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <i className="fa-brands fa-linkedin-in"></i>
                  </a>
                  <a
                    href="https://www.instagram.com/fariel.ariandi_/"
                    target="_blank"
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#E4405F] hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Kanan: Form */}
            <div
              data-aos="fade-left"
              className="bg-gray-50 p-6 md:p-8 rounded-xl border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Kirim Pesan
              </h3>
              <form
                action="https://api.web3forms.com/submit"
                method="POST"
                className="space-y-5"
              >
                <input
                  type="hidden"
                  name="access_key"
                  value="9b5e1717-99ab-4e09-9a3d-f435022ece31"
                />

                {/* Redirect aman ke halaman success Web3Forms */}
                <input
                  type="hidden"
                  name="redirect"
                  value="https://web3forms.com/success"
                />
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: "none" }}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Nama
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Nama Anda"
                      required
                      className="w-full rounded-lg py-3 px-4 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-shadow"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="email@anda.com"
                      required
                      className="w-full rounded-lg py-3 px-4 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-shadow"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tulis pesan Anda di sini..."
                    rows={5}
                    required
                    className="w-full rounded-lg px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-shadow"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary-blue hover:bg-secondary-purple text-white font-bold rounded-lg text-sm px-6 py-3.5 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  <span>Kirim Pesan</span>
                  <i className="fa-solid fa-paper-plane text-xs"></i>
                </button>
              </form>
            </div>
          </div>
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
