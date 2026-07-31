import { useState, type ReactNode } from "react";
import { CartContext, type CartGame } from "./cart.context";

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<CartGame[]>([]);

    const addToCart = (game: CartGame) => {
        setItems((prev) =>
            prev.some((item) => item.id === game.id) ? prev : [...prev, game]
        );
    };

    const removeFromCart = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    const clearCart = () => setItems([]);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};