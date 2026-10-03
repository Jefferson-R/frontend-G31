function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">

      <div className="max-w-6xl mx-auto px-6 py-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* INFORMACIÓN */}
          <div className="text-center md:text-left">

            <h3 className="text-white font-bold text-lg">
              💻 TechInventory
            </h3>

            <p className="text-slate-400 text-sm mt-1">
              Proyecto desarrollado con React, Tailwind CSS y APIBox.
            </p>

          </div>


          {/* REDES */}
          <div className="flex flex-wrap justify-center items-center gap-3">

            {/* GITHUB */}
            <a
              href="https://github.com/Jefferson-R"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-slate-900 border border-slate-700
                         text-slate-300 rounded-lg
                         hover:border-white hover:text-white
                         transition duration-300"
            >
              GitHub
            </a>


            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/jefferson-ramirez-60362a370/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-slate-900 border border-slate-700
                         text-slate-300 rounded-lg
                         hover:border-blue-500 hover:text-blue-400
                         transition duration-300"
            >
              LinkedIn
            </a>


            {/* WHATSAPP */}
            <a
              href="https://wa.me/51935652537"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-slate-900 border border-slate-700
                         text-slate-300 rounded-lg
                         hover:border-green-500 hover:text-green-400
                         transition duration-300"
            >
              WhatsApp
            </a>

          </div>

        </div>


        {/* PARTE INFERIOR */}
        <div className="border-t border-slate-800 mt-7 pt-5 text-center">

          <p className="text-slate-500 text-sm">
            Desarrollado por Jefferson Ramírez © 2026
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;