"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Contact() {
  // Init AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-back",
    });
  }, []);

  return (
    <main className="overflow-x-hidden">
      {/* === HEADER SECTION === */}
      <header
        className="py-16 mt-16 rounded-xl max-w-6xl mx-auto xl:max-w-[100%]"
        data-aos="fade-down"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Get In Touch
          </h1>
          <p
            className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Punya ide besar atau butuh bantuan mengembangkan website? Hubungi saya
            dan mari wujudkan visi Anda menjadi kenyataan.
          </p>
        </div>
      </header>

      {/* === CONTACT FORM & INFO === */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="max-w-7xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* === KIRI: INFO KONTAK (Putih) === */}
            <div className="p-8 md:p-12 space-y-8" data-aos="fade-right">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  Contact Information
                </h3>
                <p className="text-gray-600">
                  Jangan ragu untuk menghubungi saya melalui saluran berikut.
                </p>
              </div>

              <div className="space-y-6">
                {/* Location */}
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-primary-blue">
                      <i className="fa-solid fa-location-dot text-xl"></i>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                      Location
                    </p>
                    <p className="text-lg text-gray-800 font-medium">
                      Batam, Riau Island
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-secondary-purple">
                      <i className="fa-solid fa-envelope text-xl"></i>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                      Email
                    </p>
                    <a
                      href="mailto:farielariandi07@gmail.com"
                      className="text-lg text-gray-800 font-medium hover:text-primary-blue transition-colors"
                    >
                      farielariandi07@gmail.com
                    </a>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                      <i className="fa-regular fa-clock text-xl"></i>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                      Availability
                    </p>
                    <p className="text-lg text-gray-800 font-medium">
                      Monday - Friday, 9am - 5pm
                    </p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="pt-6 border-t border-gray-100">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
                  Connect
                </p>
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

            {/* === KANAN: FORM (Abu-abu lembut) === */}
            <div
              className="bg-gray-50 p-8 md:p-12 border-l border-gray-100"
              data-aos="fade-left"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Send a Message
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

                <div className="grid grid-cols-1 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Masukkan Nama Anda"
                      required
                      className="w-full rounded-lg py-3 px-4 border border-gray-300 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-shadow shadow-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Alamat Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="contoh@email.com"
                      required
                      className="w-full rounded-lg py-3 px-4 border border-gray-300 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-shadow shadow-sm"
                    />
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
                      className="w-full rounded-lg px-4 py-3 border border-gray-300 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-shadow shadow-sm"
                    ></textarea>
                  </div>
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
    </main>
  );
}