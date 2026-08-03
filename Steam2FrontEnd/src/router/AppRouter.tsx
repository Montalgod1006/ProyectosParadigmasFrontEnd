import { Route, Routes } from "react-router"
import { Navbar } from "../presentation/components"
import { BibliotecaPage, CarritoPage, HistorialComprasPage, HomePage } from "../presentation/pages"

export const AppRouter = () => {
    return (
        <div className="min-h-screen bg-gray-900">
            <Navbar />
            
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/biblioteca" element={<BibliotecaPage />} />
                <Route path="/carrito" element={<CarritoPage />} />
                <Route path="/historial" element={<HistorialComprasPage />} />
            </Routes>
        </div>
    )
}