
import Link from 'next/link';
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-amber-900">Sabor del Hogar</h1>
            </div>
            <div className="flex space-x-8">
              <Link href="/" className="text-amber-900 hover:text-amber-700 font-medium transition-colors">
                Inicio
              </Link>
              <Link href="/platos" className="text-amber-900 hover:text-amber-700 font-medium transition-colors">
                Platos
              </Link>
              <Link href="/nosotros" className="text-amber-900 hover:text-amber-700 font-medium transition-colors">
                Nosotros
              </Link>
              <Link href="/contacto" className="text-amber-900 hover:text-amber-700 font-medium transition-colors">
                Contacto
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Added 'h-screen' or 'h-[600px]' to ensure it HAS height */}
      <section className="relative w-full h-[600px] overflow-hidden bg-zinc-900">

        {/* 1. THE ACTUAL IMAGE - High priority, filling the background */}
        <div className="absolute inset-0 z-0">
          <Image
              src="/hero.webp"
              alt="Sabor del Hogar"
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
              quality={100}
          />

          {/* 2. THE OVERLAY - Darkens the image so text isn't white-on-white */}
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-10"></div>
        </div>

        {/* 3. THE CONTENT - Forced to sit on top with z-20 */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center py-12 md:py-0">
          <div className="max-w-2xl text-white">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 tracking-tight drop-shadow-xl">
              El Sabor de <span className="text-amber-500">Casa</span>
            </h2>
            <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 text-gray-200 drop-shadow-md leading-relaxed max-w-lg">
              Comida casera como la de mamá. Platos tradicionales hechos con amor
              y los ingredientes más frescos.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                  href="/platos"
                  className="bg-amber-600 hover:bg-amber-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg transition-all shadow-2xl text-center"
              >
                Ver Menú
              </Link>
              <Link
                  href="#contacto"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg transition-all text-center"
              >
                Contacto
              </Link>
            </div>
          </div>
        </div>
      </section>




      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-amber-900">
            Platos Favoritos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105">
              <div className="h-48 bg-gradient-to-br from-red-300 via-red-400 to-pink-300 flex items-center justify-center">
                <img 
                  src="/arroz_con_pollo.webp" 
                  alt="Arroz con pollo casero - plato tradicional con arroz amarillo, pollo tierno, zanahoria y arvejas"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-3">
                  <h3 className="text-lg md:text-xl font-semibold text-amber-900">Arroz con Pollo</h3>
                  <span className="text-xs sm:text-sm bg-amber-100 text-amber-800 px-2 py-1 rounded whitespace-nowrap">
                    Plato Tradicional
                  </span>
                </div>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">
                  Arroz amarillo con pollo tierno, zanahoria y arvejas. El clásico de todos los domingos
                </p>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <span className="text-xl md:text-2xl font-bold text-amber-900">€15.50</span>
                  <button className="bg-amber-700 text-white px-4 py-2 rounded hover:bg-amber-600 transition-colors w-full sm:w-auto">
                    Pedir
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105">
              <div className="h-48 bg-gradient-to-br from-yellow-300 via-amber-300 to-orange-300 flex items-center justify-center">
                <img 
                  src="/pollo_al_horno.png" 
                  alt="Pollo al horno dorado y jugoso con papas doradas y hierbas aromáticas"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-3">
                  <h3 className="text-lg md:text-xl font-semibold text-amber-900">Pollo al Horno</h3>
                  <span className="text-xs sm:text-sm bg-amber-100 text-amber-800 px-2 py-1 rounded whitespace-nowrap">
                    Plato Casero
                  </span>
                </div>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">
                  Pollo dorado y jugoso con papas doradas y hierbas aromáticas. Como lo hacía la abuela
                </p>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <span className="text-xl md:text-2xl font-bold text-amber-900">€12.00</span>
                  <button className="bg-amber-700 text-white px-4 py-2 rounded hover:bg-amber-600 transition-colors w-full sm:w-auto">
                    Pedir
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105">
              <div className="h-48 bg-gradient-to-br from-purple-300 via-violet-300 to-indigo-300 flex items-center justify-center">
                <img 
                  src="/lomo_saltado.jpg" 
                  alt="Lomo saltado con cebolla, tomate y ají, servido con arroz blanco y papas fritas"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-3">
                  <h3 className="text-lg md:text-xl font-semibold text-amber-900">Lomo Saltado</h3>
                  <span className="text-xs sm:text-sm bg-amber-100 text-amber-800 px-2 py-1 rounded whitespace-nowrap">
                    Plato Tradicional
                  </span>
                </div>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">
                  Lomo salteado con cebolla, tomate y ají. Con arroz blanco y papas fritas
                </p>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <span className="text-xl md:text-2xl font-bold text-amber-900">€13.50</span>
                  <button className="bg-amber-700 text-white px-4 py-2 rounded hover:bg-amber-600 transition-colors w-full sm:w-auto">
                    Pedir
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-amber-900">
                Cocina con Amor
              </h2>
              <p className="text-gray-700 mb-4">
                En Sabor del Hogar, cada plato está hecho con el mismo cariño que ponía mamá 
                en su cocina. Usamos recetas familiares que han pasado de generación en generación, 
                siempre con los ingredientes más frescos y sabor auténtico.
              </p>
              <p className="text-gray-700 mb-6">
                Desde nuestro arroz con pollo del domingo hasta el pollo al horno de los miércoles, 
                cada bocado te transportará a la mesa de casa. Porque la buena comida 
                no necesita lujos, solo amor y tiempo en la cocina.
              </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link 
              href="/nosotros"
              className="bg-amber-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-800 transition-colors inline-block text-center"
            >
              Conócenos
            </Link>
          </div>
            </div>
            <div className="h-96 bg-gradient-to-br from-green-300 via-emerald-300 to-teal-300 rounded-lg flex items-center justify-center">
              <img 
                src="/carapulcra.jpg" 
                alt="Cocina casera tradicional con chef preparando platos caseros con amor y esmero"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-amber-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ven a Comer</h2>
          <p className="mb-2">Avenida Central, 123</p>
          <p className="mb-2">Martes a Domingo: 12:00 - 15:00 y 19:00 - 22:00</p>
          <p className="mb-4">Pedidos: +34 900 987 654</p>
          <p>contacto@sabordelhogar.com</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Sabor del Hogar</h3>
              <p className="text-amber-200 text-sm">
                Comida casera como la de mamá. Hecho con amor en casa.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
              <ul className="space-y-2">
                <li><Link href="/" className="text-amber-200 hover:text-white text-sm">Inicio</Link></li>
                <li><Link href="/platos" className="text-amber-200 hover:text-white text-sm">Menú</Link></li>
                <li><Link href="/nosotros" className="text-amber-200 hover:text-white text-sm">Nosotros</Link></li>
                <li><Link href="/contacto" className="text-amber-200 hover:text-white text-sm">Contacto</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Síguenos</h3>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                <span className="text-amber-200 hover:text-white cursor-pointer text-sm">Facebook</span>
                <span className="text-amber-200 hover:text-white cursor-pointer text-sm">Instagram</span>
                <span className="text-amber-200 hover:text-white cursor-pointer text-sm">Twitter</span>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-amber-800 text-center text-amber-200">
            <p>&copy; 2024 Sabor del Hogar. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
