import { createContext } from "react";

export interface CartGame {
    id: number;
    title: string;
    image: string;
    price: number;
}

export interface CartContextValue {
    items: CartGame[];
    addToCart: (game: CartGame) => void;
    removeFromCart: (id: number) => void;
    clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);
