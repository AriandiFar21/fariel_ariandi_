'use client';

import { useEffect } from 'react';

interface Project {
  image: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  link: string;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

export default function ProjectModal({ isOpen, onClose, project }: ModalProps) {
  
  // 1. Fitur: Tutup modal saat tombol ESC ditekan
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    // Cleanup (Hapus event listener saat modal tertutup agar tidak membebani memori)
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Jika modal tertutup atau tidak ada data project, jangan tampilkan apa-apa
  if (!isOpen || !project) return null;

  // 2. Fitur: Tutup modal saat klik di area hitam (Overlay)
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Jika target yang diklik adalah overlay (bukan konten modal), maka tutup
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      onClick={handleOverlayClick}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] transition-opacity duration-300 animate-fade-in"
    >
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full mx-4 transform transition-transform duration-300 relative animate-slide-up overflow-hidden">
        
        {/* Tombol Close (X) */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors duration-200 text-3xl font-bold z-10"
        >
          &times;
        </button>

        {/* Gambar Project */}
        <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden shadow-sm">
            <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
            />
        </div>

        {/* Kategori */}
        <span className="text-xs font-bold tracking-wider text-primary-blue bg-blue-50 px-3 py-1 rounded-full mb-3 inline-block uppercase">
          {project.category}
        </span>

        {/* Judul & Deskripsi */}
        <h3 className="text-3xl font-bold text-gray-900 mb-4">{project.title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

        {/* Teknologi (Tags) */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech, index) => (
            <span key={index} className="text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              {tech}
            </span>
          ))}
        </div>

        {/* Tombol Visit */}
        <div className="text-right">
            <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-primary-blue hover:bg-secondary-purple text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
            Visit Project
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
        </div>
      </div>
    </div>
  );
}