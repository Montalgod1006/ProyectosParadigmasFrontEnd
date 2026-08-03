import { Link } from "react-router";
import { useUser } from "../../hooks";

 export const HistorialComprasPage = () => {
    const {data, isLoading, error} = useUser();
    const users = data?.data?.invoices ?? [];

    if (isLoading) return <p>Cargando facturas</p>;
    if (error) return <p>Error al cargar las facturas</p>;
    if (users.length === 0) return <p>No hay facturas disponibles</p>;

    const compras = users.map((invoice) => ({
    id: invoice.id,
    userName: data?.data.userName, // nombre del usuario
    invoiceDate: invoice.invoiceDate,
    total: invoice.total,
    }));



  if (compras.length === 0) {
    return (
      <div className="bg-gray-900 min-h-screen text-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-10 text-center">
          <h1 className="text-white text-2xl font-bold mb-3">
            No tienes compras registradas
          </h1>
          <p className="text-gray-400 mb-6">
            Cuando realices compras aparecerán aquí.
          </p>
          <Link
            to="/"
            className="inline-block bg-sky-700 hover:bg-sky-600 text-white px-4 py-2 rounded transition-colors"
          >
            Ir a la tienda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 min-h-screen text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Migaja de pan */}
        <p className="text-sm text-gray-400 mb-2">
          <Link to="/" className="hover:text-white">Inicio</Link>
          {" > "}
          Historial de compras
        </p>

        <h1 className="text-white text-2xl font-bold mb-6">
          Historial de compras ({compras.length})
        </h1>

        <div className="space-y-4">
          {compras.map((compra) => (
            <div
              key={compra.id}
              className="bg-gray-800 rounded p-4 flex flex-col sm:flex-row gap-4"
            >
             <div className="flex-1 flex flex-col justify-between">
                <h2 className="text-white font-semibold text-lg">
                  {compra.userName}
                </h2>
                <p className="text-gray-400 text-sm">
                  Fecha de compra: {compra.invoiceDate}
                </p>
              </div>

              <div className="text-right sm:self-start font-semibold text-white">
                ${compra.total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


