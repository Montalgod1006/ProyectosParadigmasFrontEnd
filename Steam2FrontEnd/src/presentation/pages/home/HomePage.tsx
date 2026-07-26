import { useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Search } from "lucide-react";

// 10 juegos de ejemplo para el carrusel de destacados, mientras no exista la conexión con el backend
const FEATURED_GAMES = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    title: `Juego Destacado ${i + 1}`,
    reviewsLabel: "Muy positivas",
    reviewsCount: 1000 + i * 137,
    tags: ["Estrategia", "Histórico", "Táctico"],
    price: 12.99,
    discountPrice: 9.74,
    discount: 25,
    image: `https://picsum.photos/seed/steam2-featured-${i}/800/450`,
    thumbnails: [
        `https://picsum.photos/seed/steam2-thumb-${i}-1/200/120`,
        `https://picsum.photos/seed/steam2-thumb-${i}-2/200/120`,
        `https://picsum.photos/seed/steam2-thumb-${i}-3/200/120`,
        `https://picsum.photos/seed/steam2-thumb-${i}-4/200/120`,
    ],
}));

export const HomePage = () => {
    const [wishlistCount] = useState(0);
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentGame = FEATURED_GAMES[currentIndex];

    const goPrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? FEATURED_GAMES.length - 1 : prev - 1));
    };

    const goNext = () => {
        setCurrentIndex((prev) => (prev === FEATURED_GAMES.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="bg-gray-900 min-h-screen text-gray-300">
            {/* Inicio barra de buscador y lista de deseados */}
            <div className="bg-gray-800 border-b border-gray-700">
                <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                    <div className="flex-1 flex items-center">
                        <div className="flex-1 flex items-center bg-gray-900 border border-gray-700 rounded">
                            <input
                                type="text"
                                placeholder="Buscar en la tienda"
                                className="w-full bg-transparent px-3 py-1.5 text-sm outline-none placeholder:text-gray-500"
                            />
                            <button className="px-3 py-1.5 text-gray-400 hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-sm">
                                <Search size={16} />
                            </button>
                        </div>
                    </div>

                    <span className="flex items-center gap-1 text-sm whitespace-nowrap">
                        <Heart size={16} />
                        Lista de deseados
                        <span className="text-gray-500">({wishlistCount})</span>
                    </span>
                </div>
            </div>
            {/* Fin barra de buscador y lista de deseados */}

            {/* Inicio Destacados y recomendados (carrusel de 10) */}
            <div className="max-w-7xl mx-auto px-4 py-6">
                <h2 className="text-white text-lg font-semibold mb-3">
                    Destacados y recomendados
                </h2>

                <div className="relative bg-gray-800 rounded overflow-hidden flex flex-col md:flex-row">
                    {/* Flecha anterior */}
                    <button
                        onClick={goPrev}
                        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <div className="md:w-2/3">
                        <img
                            src={currentGame.image}
                            alt={currentGame.title}
                            className="w-full h-64 md:h-full object-cover"
                        />
                    </div>

                    {/* Flecha siguiente */}
                    <button
                        onClick={goNext}
                        className="absolute right-2 md:right-[calc(33.333%+0.5rem)] top-32 md:top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                        <ChevronRight size={20} />
                    </button>

                    <div className="md:w-1/3 p-5 flex flex-col justify-between">
                        <div>
                            <h3 className="text-white text-xl font-bold mb-1">
                                {currentGame.title}
                            </h3>
                            <p className="text-sky-400 text-sm mb-3">
                                {currentGame.reviewsLabel}{" "}
                                <span className="text-gray-500">
                                    ({currentGame.reviewsCount} reseñas)
                                </span>
                            </p>

                            <div className="grid grid-cols-2 gap-2 mb-4">
                                {currentGame.thumbnails.map((thumb, i) => (
                                    <img
                                        key={i}
                                        src={thumb}
                                        alt={`Captura ${i + 1}`}
                                        className="rounded w-full h-16 object-cover"
                                    />
                                ))}
                            </div>

                            <p className="text-green-400 text-sm mb-2">
                                Recomendado{" "}
                                <span className="text-gray-400">
                                    porque jugaste títulos con estas etiquetas
                                </span>
                            </p>

                            <div className="flex flex-wrap gap-1 mb-4">
                                {currentGame.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-2">
                            <span className="bg-green-600 text-white text-sm font-bold px-2 py-1 rounded">
                                -{currentGame.discount}%
                            </span>
                            <div className="text-right">
                                <p className="text-gray-500 line-through text-xs">
                                    ${currentGame.price.toFixed(2)} USD
                                </p>
                                <p className="text-white font-bold">
                                    ${currentGame.discountPrice.toFixed(2)} USD
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Indicadores del carrusel (1 de 10) */}
                <div className="flex justify-center gap-2 mt-3">
                    {FEATURED_GAMES.map((game, i) => (
                        <button
                            key={game.id}
                            onClick={() => setCurrentIndex(i)}
                            aria-label={`Ir al destacado ${i + 1}`}
                            className={`w-2 h-2 rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                                i === currentIndex ? "bg-sky-400" : "bg-gray-600 hover:bg-gray-500"
                            }`}
                        />
                    ))}
                </div>
            </div>
            {/* Fin Destacados y recomendados */}
        </div>
    );
};