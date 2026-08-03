import { createContext } from "react";

export interface CartGame {
    id: string;
    title: string;
    image: string;
    price: number;
}

export interface IdsGames {
    idGames: string[]
}

export interface CartContextValue {
    items: CartGame[];
    addToCart: (game: CartGame) => void;
    removeFromCart: (id: string) => void;
    clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);
