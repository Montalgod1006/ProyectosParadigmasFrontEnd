import { useState } from "react";
import { ArrowUp, Filter, Search } from "lucide-react";

// Juegos de ejemplo para la biblioteca, mientras no exista la conexión con el backend
const LIBRARY_GAMES = [
    { id: 0, title: "Aurora Frontier", installed: true },
    { id: 1, title: "Blade Requiem", installed: false },
    { id: 2, title: "Crimson Outpost", installed: true },
    { id: 3, title: "Dune Wanderer", installed: false },
    { id: 4, title: "Echo Protocol", installed: true },
    { id: 5, title: "Frostbound", installed: false },
    { id: 6, title: "Galewatch", installed: false },
    { id: 7, title: "Hollow Peaks", installed: true },
    { id: 8, title: "Ironclad Legacy", installed: false },
    { id: 9, title: "Jade Serpent", installed: false },
    { id: 10, title: "Kingdom of Ash", installed: true },
    { id: 11, title: "Lunar Siege", installed: false },
    { id: 12, title: "Midnight Convoy", installed: true },
    { id: 13, title: "Nova Drift", installed: false },
    { id: 14, title: "Obsidian Vale", installed: false },
    { id: 15, title: "Phantom Circuit", installed: true },
    { id: 16, title: "Quiet Harbor", installed: false },
    { id: 17, title: "Ruin Seekers", installed: false },
    { id: 18, title: "Silent Foundry", installed: true },
    { id: 19, title: "Twilight March", installed: false },
    { id: 20, title: "Umbra Reach", installed: false },
    { id: 21, title: "Voidrunner", installed: true },
].map((game) => ({
    ...game,
    cover: `https://picsum.photos/seed/steam2-lib-${game.id}/300/400`,
}));

export const BibliotecaPage = () => {
    const [search, setSearch] = useState("");

    const filteredGames = LIBRARY_GAMES.filter((game) =>
        game.title.toLowerCase().includes(search.toLowerCase())
    );

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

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
                            className={`w-full flex items-center gap-2 px-3 py-1.5 text-sm text-left hover:bg-gray-700 ${
                                game.installed ? "text-white font-semibold" : "text-gray-400"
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