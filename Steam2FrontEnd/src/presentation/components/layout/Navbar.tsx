import { Menu, ShoppingCart, User, X } from "lucide-react";
import { useState } from "react"
import { NavLink } from "./NavLink";
import { useLocation } from "react-router";
import { MobileNavLink } from "./MobileNavLink";

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [cartCount] = useState(0);

    const location = useLocation();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const isActice = (path: string) => {
        if (path === "/") {
            return location.pathname === "/";
        }

        return location.pathname.startsWith(path);
    };

    return (
        <nav className="bg-gray-800 text-white shadow-md border-b border-gray-700">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-stretch justify-between h-16">
                    {/* Inicio logo y Titulo */}
                    <div className="flex-1 flex items-center">
                        <span className="font-bold text-xl">STEAM 2</span> {/* Nombre provisional */}
                    </div>
                    {/* Fin logo y Titulo */}

                    {/* Inicio Navegacion centrada en escritorio (Tienda / Biblioteca) */}
                    <div className="hidden md:flex items-stretch">
                        <NavLink
                            active={isActice("/")}
                            text="TIENDA"
                            to="/"
                        />
                        <NavLink
                            active={isActice("/biblioteca")}
                            text="BIBLIOTECA"
                            to="/biblioteca"
                        />
                    </div>
                    {/* Fin Navegacion centrada en escritorio */}

                    {/* Inicio carrito, cuenta y boton menu movil */}
                    <div className="flex-1 flex items-center justify-end gap-3">
                        <button className="relative flex items-center justify-center w-9 h-9 rounded-full hover:bg-gray-700 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
                            <ShoppingCart size={18} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-sky-500 text-white text-[10px] leading-none rounded-full w-4 h-4 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        <button className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
                            <User size={18} />
                        </button>

                        <div className="md:hidden flex items-center">
                            <button
                                onClick={toggleMenu}
                                className="text-white hover:text-sky-400 focus:outline-none"
                            >
                                {isMenuOpen ? <X /> : <Menu />}
                            </button>
                        </div>
                    </div>
                    {/* Fin carrito, cuenta y boton menu movil */}
                </div>
            </div>
            {/* Inicio Menu Movil */}
            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <MobileNavLink
                         text="TIENDA"
                         to="/"
                         active
                        />
                        <MobileNavLink
                         text="BIBLIOTECA"
                         to="/biblioteca"
                        />
                    </div>
                </div>
            )}
            {/* Fin Menu Movil */}
        </nav>
    )
}