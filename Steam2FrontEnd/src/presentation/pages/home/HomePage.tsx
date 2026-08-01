import { useState } from "react";
import { ChevronLeft, ChevronRight, Search, ShoppingCart } from "lucide-react";
import { useCart } from "../../stores";
import { useGames } from "../../hooks";

    export const HomePage = () => {
        
        
        const {data, isLoading, error} = useGames();
        const games = data?.data?.items ?? [];
        const [currentIndex, setCurrentIndex] = useState(0);
        const { items, addToCart } = useCart();
    
    if (isLoading) return <p>Cargando Juegos</p>;
    if (error) return <p>Error al cargar los juegos</p>;
    if (games.length === 0) return <p>No hay juegos disponibles</p>;


    const currentGame = games[currentIndex];
    const thumbnails = Array.from({ length: 4 }, () => currentGame.imageUrl);
    const isInCart = items.some((item) => item.id === currentGame.id);

    const goPrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? games.length - 1 : prev - 1));
    };

    const goNext = () => {
        setCurrentIndex((prev) => (prev === games.length - 1 ? 0 : prev + 1));
    };

    const handleAddToCart = () => {
        addToCart({
            id: currentGame.id,
            title: currentGame.name,
            image: currentGame.imageUrl,
            price: currentGame.price,
        });
    };


    return (
            
        <div className="bg-gray-900 min-h-screen text-gray-300">
            {/* Inicio barra de buscador */}
            <div className="bg-gray-800 border-b border-gray-700">
                <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                    <div className="flex-1 flex items-center">
                        <div className="flex-1 flex items-center bg-gray-900 border border-gray-700 rounded">
                            <input
                                type="text"
                                placeholder="Buscar en la tienda"
                                className="w-full bg-transparent px-3 py-1.5 text-sm outline-none placeholder:text-gray-500"
                            />
                            <button className="px-3 py-1.5 text-gray-400 hover:text-white">
                                <Search size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {/* Fin barra de buscador */}

            {/* Inicio Destacados y recomendados (carrusel de 10) */}
            <div className="max-w-7xl mx-auto px-4 py-6">
                <h2 className="text-white text-lg font-semibold mb-3">
                    Juegos Disponibles:
                </h2>

                <div className="bg-gray-800 rounded overflow-hidden flex flex-col md:flex-row">
                    <div className="md:w-2/3">
                        <img
                            src={currentGame.imageUrl}
                            alt={currentGame.name}
                            className="w-full h-64 md:h-full object-cover"
                        />
                    </div>

                    <div className="md:w-1/3 p-5 flex flex-col justify-between">
                        <div>
                            <h3 className="text-white text-xl font-bold mb-1">
                                {currentGame.name}
                            </h3>


                            <div className="grid grid-cols-2 gap-2 mb-4">
                                {thumbnails.map((thumb, i) => (
                                    <img
                                        key={i}
                                        src={thumb}
                                        alt={`Captura ${i + 1}`}
                                        className="rounded w-full h-16 object-cover"
                                    />
                                ))}
                            </div>
                            <div className="flex flex-wrap gap-1 mb-4">
                                    <span
                                        key={currentGame.genre}
                                        className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded"
                                    >
                                        {currentGame.genre}
                                    </span>
                              
                            </div>
                            <div className="flex flex-wrap gap-1 mb-4">
                                <strong>Descripción:</strong>
                                    <span>
                                         {currentGame.description}
                                    </span>
                              
                            </div>

                          
                        </div>

                        <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-end gap-2">
                                <div className="text-right">
                                    <p className="text-white font-bold">
                                        ${currentGame.price.toFixed(2)} USD
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={isInCart}
                                className="flex items-center justify-center gap-2 bg-sky-700 hover:bg-sky-600 text-white py-2 rounded transition-colors"
                            >
                                <ShoppingCart size={16} />
                                {isInCart ? "Ya está en tu carrito" : "Añadir al carrito"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Controles del carrusel: anterior, puntos, siguiente */}
                <div className="flex items-center justify-center gap-4 mt-4">
                    <button
                        onClick={goPrev}
                        className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-full"
                    >
                        <ChevronLeft size={18} />
                    </button>

                    <div className="flex gap-2">
                        {games.map((game, i) => (
                            <button
                                key={game.id}
                                onClick={() => setCurrentIndex(i)}
                                className={`w-2 h-2 rounded-full ${
                                    i === currentIndex ? "bg-sky-400" : "bg-gray-600 hover:bg-gray-500"
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={goNext}
                        className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-full"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>
            {/* Fin Destacados y recomendados */}
        </div>
    );
};