import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="min-h-[calc(100vh-64px)] bg-slate-950 text-white">

      <section className="max-w-6xl mx-auto px-6 py-20">

        {/* PARTE PRINCIPAL */}
        <div className="text-center max-w-4xl mx-auto">

          <span className="inline-block px-4 py-2 mb-6 text-sm font-semibold
                           text-blue-400 bg-blue-500/10 border border-blue-500/20
                           rounded-full">
            💻 Sistema de Gestión Tecnológica
          </span>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Gestiona tus equipos
            <span className="block text-blue-500 mt-2">
              de forma simple
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Administra laptops, monitores, periféricos y otros equipos
            tecnológicos desde un solo lugar.
          </p>

          {/* BOTONES */}
          <div className="mt-8 flex justify-center gap-4 flex-wrap">

            <Link
              to="/devices"
              className="bg-blue-600 hover:bg-blue-500
                         px-6 py-3 rounded-lg font-semibold
                         transition duration-300"
            >
              Ver inventario →
            </Link>

            <a
              href="#funciones"
              className="bg-slate-800 hover:bg-slate-700
                         border border-slate-700
                         px-6 py-3 rounded-lg font-semibold
                         transition duration-300"
            >
              Conocer más
            </a>

          </div>

        </div>


        {/* CARACTERÍSTICAS */}
        <div
          id="funciones"
          className="grid md:grid-cols-3 gap-6 mt-20"
        >

          {/* CARD 1 */}
          <div className="bg-slate-900 border border-slate-800
                          rounded-2xl p-7
                          hover:border-blue-500/50
                          hover:-translate-y-1
                          transition duration-300">

            <div className="text-3xl mb-4">
              📦
            </div>

            <h3 className="text-xl font-bold mb-2">
              Control de inventario
            </h3>

            <p className="text-slate-400 leading-relaxed">
              Visualiza todos los equipos registrados y controla
              fácilmente el stock disponible.
            </p>

          </div>


          {/* CARD 2 */}
          <div className="bg-slate-900 border border-slate-800
                          rounded-2xl p-7
                          hover:border-blue-500/50
                          hover:-translate-y-1
                          transition duration-300">

            <div className="text-3xl mb-4">
              ⚡
            </div>

            <h3 className="text-xl font-bold mb-2">
              Gestión rápida
            </h3>

            <p className="text-slate-400 leading-relaxed">
              Registra, edita y elimina equipos desde una interfaz
              sencilla desarrollada con React.
            </p>

          </div>


          {/* CARD 3 */}
          <div className="bg-slate-900 border border-slate-800
                          rounded-2xl p-7
                          hover:border-blue-500/50
                          hover:-translate-y-1
                          transition duration-300">

            <div className="text-3xl mb-4">
              ☁️
            </div>

            <h3 className="text-xl font-bold mb-2">
              Datos persistentes
            </h3>

            <p className="text-slate-400 leading-relaxed">
              La información del inventario se almacena mediante
              APIBox para mantener tus datos disponibles.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}

export default HomePage;