import { Menu, ShoppingCart, User, X } from "lucide-react";
import { useState } from "react"
import { NavLink } from "./NavLink";
import { Link, useLocation } from "react-router";
import { MobileNavLink } from "./MobileNavLink";
import { useCart } from "../../stores";

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { items } = useCart();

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
                        <Link to={"/"} className="font-bold text-xl">STEAM 2</Link>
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
                        <NavLink
                            active={isActice("/historial")}
                            text="HISTORIAL COMPRAS"
                            to="/historial"
                        /> 
                    </div>
                    {/* Fin Navegacion centrada en escritorio */}

                    {/* Inicio carrito, cuenta y boton menu movil */}
                    <div className="flex-1 flex items-center justify-end gap-3">
                        <Link
                            to="/carrito"
                            className="flex items-center gap-1 rounded-full hover:bg-gray-700 px-3 py-2"
                        >
                            <ShoppingCart size={18} />
                            <span className="text-xs bg-sky-500 text-white rounded-full px-1.5">
                                {items.length}
                            </span>
                        </Link>

                        <button className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-700 hover:bg-gray-600">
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
                    <div className="md:flex items-stretch">
                        <MobileNavLink
                            active={isActice("/")}
                            text="TIENDA"
                            to="/"
                        />
                        <MobileNavLink
                            active={isActice("/biblioteca")}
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