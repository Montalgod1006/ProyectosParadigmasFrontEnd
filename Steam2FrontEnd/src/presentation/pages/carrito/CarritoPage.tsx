import { Link } from "react-router";
import {
    PayPalOneTimePaymentButton,
    type OnApproveDataOneTimePayments,
} from "@paypal/react-paypal-js/sdk-v6";
import { useCart } from "../../stores";
import { useCaptureOrder, useCreateOrder } from "../../hooks";

// usuario de prueba fijo
const CURRENT_USER_ID = "40ced46f-6c41-4827-9c56-a4ab8636e2c4";

const CarritoContenido = () => {
    const { items, removeFromCart, clearCart } = useCart();
    const { mutateAsync: createOrder } = useCreateOrder();
    const { mutateAsync: captureOrder } = useCaptureOrder();

    const total = items.reduce((sum, item) => sum + item.price, 0);

    if (items.length === 0) {
        return (
            <div className="bg-gray-900 min-h-screen text-gray-300">
                <div className="max-w-7xl mx-auto px-4 py-10 text-center">
                    <h1 className="text-white text-2xl font-bold mb-3">
                        Tu carro de la compra está vacío
                    </h1>
                    <p className="text-gray-400 mb-6">
                        Agrega juegos desde la tienda para verlos aquí.
                    </p>
                    <Link
                        to="/"
                        className="inline-block bg-sky-700 hover:bg-sky-600 text-white px-4 py-2 rounded transition-colors"
                    >
                        Seguir comprando
                    </Link>
                </div>
            </div>
        );
    }

    const handleCreateOrder = async () => {
        const response = await createOrder({
            userId: CURRENT_USER_ID,
            gameIds: items.map((item) => item.id),
        });

        return { orderId: response.data.payPalOrderId };
    };

    const handleApprove = async (data: OnApproveDataOneTimePayments) => {
        await captureOrder({
            orderId: data.orderId,
            userId: CURRENT_USER_ID,
            gameIds: items.map((item) => item.id)
        });

        clearCart();
        alert("Pago completado");
        <div>PAGO COMPLETADO</div>
    };

    return (
        <div className="bg-gray-900 min-h-screen text-gray-300">
            <div className="max-w-7xl mx-auto px-4 py-6">
                {/* Inicio migaja de pan */}
                <p className="text-sm text-gray-400 mb-2">
                    <Link to="/" className="hover:text-white">Inicio</Link>
                    {" > "}
                    Tu carro de la compra ({items.length} artículo{items.length !== 1 ? "s" : ""})
                </p>
                {/* Fin migaja de pan */}

                <h1 className="text-white text-2xl font-bold mb-6">
                    Tu carro de la compra ({items.length} artículo{items.length !== 1 ? "s" : ""})
                </h1>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Inicio lista de juegos en el carrito */}
                    <div className="flex-1 space-y-4">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="bg-gray-800 rounded p-4 flex flex-col sm:flex-row gap-4"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full sm:w-48 h-28 object-cover rounded"
                                />

                                <div className="flex-1 flex flex-col justify-between">
                                    <h2 className="text-white font-semibold text-lg">
                                        {item.title}
                                    </h2>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-sky-400 hover:underline text-sm w-fit outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                                    >
                                        Eliminar
                                    </button>
                                </div>

                                <div className="text-right sm:self-start font-semibold text-white">
                                    ${item.price.toFixed(2)}
                                </div>
                            </div>
                        ))}

                        {/* Inicio acciones inferiores */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                            <Link
                                to="/"
                                className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
                            >
                                Seguir comprando
                            </Link>

                            <button
                                onClick={clearCart}
                                className="text-sm text-gray-400 hover:text-white underline"
                            >
                                Eliminar todos los artículos
                            </button>
                        </div>
                        {/* Fin acciones inferiores */}
                    </div>
                    {/* Fin lista de juegos en el carrito */}

                    {/* Inicio resumen del pedido */}
                    <div className="w-full lg:w-80 bg-gray-800 rounded p-5 h-fit">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-white font-semibold">Total estimado</span>
                            <span className="text-white font-bold text-lg">
                                ${total.toFixed(2)}
                            </span>
                        </div>

                        <p className="text-gray-400 text-sm mb-4">
                            Los impuestos de venta se calcularán durante el pago (si es aplicable).
                        </p>

                        {/* Inicio boton de PayPal (SDK v6) */}
                        <PayPalOneTimePaymentButton
                            createOrder={handleCreateOrder}
                            onApprove={handleApprove}
                            presentationMode="auto"
                        />
                        {/* Fin boton de PayPal */}
                    </div>
                    {/* Fin resumen del pedido */}
                </div>
            </div>
        </div>
    );
};

export const CarritoPage = () => {
    return <CarritoContenido />;
};