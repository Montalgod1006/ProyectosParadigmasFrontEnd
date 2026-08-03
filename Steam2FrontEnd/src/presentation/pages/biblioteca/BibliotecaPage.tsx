import { useState } from "react";
import { ArrowUp, Filter, Search } from "lucide-react";
import { useUser } from "../../hooks";

export const BibliotecaPage = () => {
    const [search, setSearch] = useState("");
    const { data, isLoading, error } = useUser();

    const libraryGames = (data?.data.games ?? []).map((game) => ({
        id: game.id,
        title: game.name,
        cover: game.imageUrl,
    }));

    const filteredGames = libraryGames.filter((game) =>
        game.title.toLowerCase().includes(search.toLowerCase())
    );

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (isLoading) {
        return (
            <div className="bg-gray-900 min-h-screen text-gray-300 flex items-center justify-center">
                Cargando tu biblioteca...
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gray-900 min-h-screen text-gray-300 flex items-center justify-center">
                No se pudo cargar tu biblioteca.
            </div>
        );
    }

    return (
        <div className="bg-gray-900 min-h-screen text-gray-300 flex">
            {/* Inicio barra lateral: buscador y lista alfabetica de juegos */}
            <aside className="w-64 bg-gray-800 border-r border-gray-700">
                <div className="p-3 flex items-center gap-2 border-b border-gray-700">
                    <div className="flex-1 flex items-center bg-gray-900 border border-gray-700 rounded">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar en tu biblioteca"
                            className="w-full bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-gray-500"
                        />
                        <span className="px-2 text-gray-500">
                            <Search size={14} />
                        </span>
                    </div>
                    <button className="p-1.5 text-gray-400 hover:text-white">
                        <Filter size={16} />
                    </button>
                </div>

                <div>
                    {filteredGames.map((game) => (
                        <button
                            key={game.id}
                            className={`w-full flex items-center gap-2 px-3 py-1.5 text-sm text-left hover:bg-gray-700 
                            }`}
                        >
                            <img
                                src={game.cover}
                                alt=""
                                className="w-5 h-5 rounded object-cover"
                            />
                            <span>{game.title}</span>
                        </button>
                    ))}
                </div>
            </aside>
            {/* Fin barra lateral */}

            {/* Inicio cuadricula de portadas */}
            <div className="flex-1 p-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4">
                    {filteredGames.map((game) => (
                        <button key={game.id}>
                            <img
                                src={game.cover}
                                alt={game.title}
                                className="w-full h-56 object-cover rounded hover:opacity-80"
                            />
                        </button>
                    ))}
                </div>

                <button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-8 flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium px-4 py-2 rounded shadow-lg"
                >
                    <ArrowUp size={16} />
                    DESPLAZARSE AL PRINCIPIO
                </button>
            </div>
            {/* Fin cuadricula de portadas */}
        </div>
    );
};