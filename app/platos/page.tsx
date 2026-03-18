import Link from 'next/link';

const platos = [
    {
        id: 1,
        nombre: "Arroz con Pollo",
        descripcion: "Arroz amarillo con pollo tierno, zanahoria y arvejas. El clásico de todos los domingos.",
        precio: 15.50,
        categoria: "Platos del Día",
        color: "from-yellow-300 via-amber-300 to-orange-300",
        imagen: "/arroz_con_pollo.webp",
        alt: "Arroz con pollo casero - plato tradicional con arroz amarillo, pollo tierno, zanahoria y arvejas"
    },
    {
        id: 2,
        nombre: "Pollo al Horno",
        descripcion: "Pollo dorado y jugoso con papas doradas y hierbas aromáticas. Como lo hacía la abuela.",
        precio: 12.00,
        categoria: "Especialidades",
        color: "from-orange-300 via-red-300 to-orange-400",
        imagen: "/pollo_al_horno.png",
        alt: "Pollo al horno dorado y jugoso con papas doradas y hierbas aromáticas"
    },
    {
        id: 3,
        nombre: "Lomo Saltado",
        descripcion: "Lomo salteado con cebolla, tomate y ají. Con arroz blanco y papas fritas.",
        precio: 13.50,
        categoria: "Platos Fuertes",
        color: "from-red-400 via-red-500 to-rose-400",
        imagen: "/lomo_saltado.jpg",
        alt: "Lomo saltado con cebolla, tomate y ají, servido con arroz blanco y papas fritas"
    },
    {
        id: 4,
        nombre: "Tallarines Rojos",
        descripcion: "Tallarines en salsa de tomate fresco con carne molida y queso rallado. Como en casa.",
        precio: 11.00,
        categoria: "Pastas",
        color: "from-red-300 via-red-400 to-pink-300",
        imagen: "/tallarines_rojos.jpg",
        alt: "Tallarines en salsa de tomate fresco con carne molida y queso rallado"
    },
    {
        id: 5,
        nombre: "Papa a la Huancaína",
        descripcion: "Papas cocidas con salsa cremosa de ají amarillo y queso. Decorada con huevo duro.",
        precio: 8.50,
        categoria: "Entradas",
        color: "from-yellow-200 via-amber-200 to-yellow-300",
        imagen: "/papa_a_la_huancaina.jpg",
        alt: "Papas cocidas con salsa cremosa de ají amarillo y queso, decorada con huevo duro"
    },
    {
        id: 6,
        nombre: "Carapulcra",
        descripcion: "Guiso tradicional de carne seca con papas y hierbas aromáticas. Sabor auténtico.",
        precio: 10.50,
        categoria: "Platos del Día",
        color: "from-amber-300 via-yellow-300 to-amber-400",
        imagen: "/carapulcra.jpg",
        alt: "Carapulcra - guiso tradicional de carne seca con papas y hierbas aromáticas"
    },
    {
        id: 7,
        nombre: "Ensalada Rusa",
        descripcion: "Papas, zanahoria, arvejas y mayonesa casera. Con pollo y huevo.",
        precio: 7.00,
        categoria: "Entradas",
        color: "from-green-200 via-lime-200 to-green-300",
        imagen: "/ensalada_rusa.jpg",
        alt: "Ensalada rusa con papas, zanahoria, arvejas, mayonesa casera, pollo y huevo"
    },
    {
        id: 8,
        nombre: "Arroz con Leche",
        descripcion: "Postre cremoso de arroz con leche, canela y pasas. Hecho en casa cada día.",
        precio: 4.50,
        categoria: "Postres",
        color: "from-yellow-200 via-amber-200 to-yellow-300",
        imagen: "/arroz_con_leche.jpg",
        alt: "Arroz con leche - postre cremoso con canela y pasas"
    },
    {
        id: 9,
        nombre: "Chicha Morada",
        descripcion: "Bebida tradicional de maíz morado con piña y limón. Refrescante y natural.",
        precio: 3.50,
        categoria: "Bebidas",
        color: "from-purple-400 via-purple-500 to-red-400",
        imagen: "/chicha_morada.jpg",
        alt: "Chicha morada - bebida tradicional de maíz morado con piña y limón"
    }
];

const categorias = ["Todos", "Platos del Día", "Especialidades", "Platos Fuertes", "Pastas", "Entradas", "Postres", "Bebidas"];

export default function Platos() {
    return (
        <div className="min-h-screen bg-amber-50">
            {/* Navigation */}
            <nav className="bg-white shadow-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <Link href="/" className="text-2xl font-bold text-amber-900">Sabor del Hogar</Link>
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

            {/* Hero Section */}
            <div className="relative h-64 bg-gradient-to-br from-amber-400 via-orange-400 to-red-400">
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/30 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-900/20 to-transparent"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                    <div className="text-white max-w-2xl">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 drop-shadow-lg">Nuestro Menú</h1>
                        <p className="text-base md:text-lg lg:text-xl text-white/95 drop-shadow leading-relaxed">
                            Comida casera de toda la vida. Platos tradicionales hechos con amor 
                            y los ingredientes más frescos, justo como en casa.
                        </p>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-wrap gap-2 justify-center">
                    {categorias.map((categoria) => (
                        <button
                            key={categoria}
                            className="px-4 py-2 bg-white border border-amber-300 rounded-full text-amber-900 hover:bg-amber-100 transition-colors"
                        >
                            {categoria}
                        </button>
                    ))}
                </div>
            </div>

            {/* Products Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {platos.map((plato) => (
                        <div key={plato.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105">
                            <div className={`h-48 bg-gradient-to-br ${plato.color} flex items-center justify-center`}>
                                <img
                                    src={plato.imagen}
                                    alt={plato.alt}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-4 md:p-6">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-3">
                                    <h3 className="text-lg md:text-xl font-semibold text-amber-900">{plato.nombre}</h3>
                                    <span className="text-xs sm:text-sm bg-amber-100 text-amber-800 px-2 py-1 rounded whitespace-nowrap">
                                        {plato.categoria}
                                    </span>
                                </div>
                                <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">
                                    {plato.descripcion}
                                </p>
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                    <span className="text-xl md:text-2xl font-bold text-amber-900">€{plato.precio.toFixed(2)}</span>
                                    <button className="bg-amber-700 text-white px-4 py-2 rounded hover:bg-amber-600 transition-colors w-full sm:w-auto">
                                        Pedir
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Call to Action */}
            <section className="py-16 bg-amber-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">¿Hambre? Ven a probar</h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto text-amber-100">
                        Tenemos muchos más platos caseros en nuestro menú diario.
                        Visítanos o llama para pedir. ¡Te esperamos!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contacto"
                            className="bg-white text-amber-900 px-6 py-3 rounded-lg font-semibold hover:bg-amber-50 transition-colors text-center"
                        >
                            Pedir Ahora
                        </Link>
                        <Link
                            href="/"
                            className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-amber-900 transition-colors text-center"
                        >
                            Volver al Inicio
                        </Link>
                    </div>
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
