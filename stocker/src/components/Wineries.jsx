import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SideBar } from "./SideBar";
import { warehousesApi } from "../services/warehouses";

export default function Wineries() {
  const [warehouses, setWarehouses] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await warehousesApi.list();
      setWarehouses(data);
    } catch (e) {
      setError(e.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!confirm("¿Eliminar bodega?")) return;
    try {
      await warehousesApi.remove(id);
      await load();
    } catch (e) {
      alert(e.message || "Error");
    }
  };

  return (
    <div>
      <SideBar />
      <h1 className="ml-82 text-3xl font-bold">Wineries</h1>

      <div className="ml-87 mt-4">
        <button
          onClick={() => navigate("/formulariobodegas")}
          className="bg-menu p-2 font-bold text-white cursor-pointer border rounded-full hover:bg-buttons w-30"
        >
          + Nuevo
        </button>
        <button
          onClick={load}
          className="ml-3 bg-gray-200 p-2 font-bold cursor-pointer border rounded-full hover:bg-gray-300"
        >
          Refrescar
        </button>
      </div>

      {error && <div className="ml-82 mt-3 text-red-600 font-semibold">{error}</div>}
      {loading && <div className="ml-82 mt-3">Cargando...</div>}

      <div className="ml-72 mr-10">
        <table className="min-w-full border-collapse mt-11 border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">Nombre</th>
              <th className="px-6 py-3 text-left">Código</th>
              <th className="px-6 py-3 text-left">Dirección</th>
              <th className="px-6 py-3 text-left">Activa</th>
              <th className="px-6 py-3 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white text-gray-700">
            {warehouses.map((w) => (
              <tr key={w.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{w.name}</td>
                <td className="px-6 py-4">{w.code || "-"}</td>
                <td className="px-6 py-4">{w.address || "-"}</td>
                <td className="px-6 py-4">{w.active ? "Sí" : "No"}</td>
                <td className="px-6 py-4">
                  <button className="mr-3 underline text-menu font-bold"
                    onClick={() => navigate(`/formulariobodegas?id=${w.id}`)}
                  >
                    Editar
                  </button>
                  <button className="underline text-red-600 font-bold" onClick={() => onDelete(w.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {!loading && warehouses.length === 0 && (
              <tr>
                <td className="px-6 py-6" colSpan="5">No hay bodegas. Crea una con “+ Nuevo”.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
