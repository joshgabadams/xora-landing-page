export default function Footer() {
  return (
    <footer className="relative bg-black pt-16 pb-12 overflow-hidden">
      {/* Top decorative blue overlay */}
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-blue-700/20 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Logo + Nav + Social - Centered */}
        <div className="flex flex-col items-center gap-12">
          {/* Logo Placeholder */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-xl bg-white/10 flex items-center justify-center">
              {/* Replace this image later */}
              <img
                src="src\assets\Logo.svg"
                alt="XORA Logo"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-3 text-white text-[28px] font-bold tracking-[3px] font-['Archivo_Black']">
              XORA
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-9 gap-y-3 text-sm font-medium">
            {['Features', 'Modules', 'Pricing', 'Resources', 'About us', 'Blog'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/80 hover:text-white transition-colors px-4 py-2"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex gap-6">
            <a
              href="#"
              className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white/80 hover:text-white"
            >
              <i className="fa-brands fa-x-twitter text-lg"></i>
            </a>

            <a
              href="#"
              className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white/80 hover:text-white"
            >
              <i className="fa-brands fa-instagram text-lg"></i>
            </a>

            <a
              href="#"
              className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white/80 hover:text-white"
            >
              <i className="fa-brands fa-linkedin-in text-lg"></i>
            </a>

            <a
              href="#"
              className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white/80 hover:text-white"
            >
              <i className="fa-brands fa-facebook-f text-lg"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Semicircle Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-64 bg-gradient-to-t from-blue-700/40 to-transparent rounded-t-full pointer-events-none" />
    </footer>
  );
}