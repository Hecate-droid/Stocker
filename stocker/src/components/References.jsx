import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SideBar } from "./SideBar";
import { itemsApi } from "../services/items";

export default function References() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await itemsApi.list();
      setItems(data);
    } catch (e) {
      setError(e.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!confirm("¿Eliminar referencia?")) return;
    try {
      await itemsApi.remove(id);
      await load();
    } catch (e) {
      alert(e.message || "Error");
    }
  };

  return (
    <div className="">
      <SideBar />
      <h1 className="ml-82 text-3xl font-bold">References</h1>

      <div className="ml-87 mt-4">
        <button
          onClick={() => navigate("/formularioreferencia")}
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

      <h2 className="ml-82 mt-4 text-xl font-bold">Productos</h2>

      {error && <div className="ml-82 mt-3 text-red-600 font-semibold">{error}</div>}
      {loading && <div className="ml-82 mt-3">Cargando...</div>}

      <div className="ml-72 mr-10">
        <table className="min-w-full border-collapse mt-11 border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">Código de Barras</th>
              <th className="px-6 py-3 text-left">Nombre</th>
              <th className="px-6 py-3 text-left">Presentación</th>
              <th className="px-6 py-3 text-left">Categoría</th>
              <th className="px-6 py-3 text-left">%IVA</th>
              <th className="px-6 py-3 text-left">Stock mínimo</th>
              <th className="px-6 py-3 text-left">Cant x Und</th>
              <th className="px-6 py-3 text-left">Activo</th>
              <th className="px-6 py-3 text-left">Acciones</th>
            </tr>
          </thead>

          <tbody className="bg-white text-gray-700">
            {items.map((it) => (
              <tr key={it.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{it.barcode || "-"}</td>
                <td className="px-6 py-4">{it.name}</td>
                <td className="px-6 py-4">{it.presentation || "-"}</td>
                <td className="px-6 py-4">{it.category || "-"}</td>
                <td className="px-6 py-4">{it.ivaPercent ?? 0}</td>
                <td className="px-6 py-4">{it.minStock ?? 0}</td>
                <td className="px-6 py-4">{it.unitsPerPack ?? 1}</td>
                <td className="px-6 py-4">{it.active ? "Sí" : "No"}</td>
                <td className="px-6 py-4">
                  <button
                    className="mr-3 underline text-menu font-bold"
                    onClick={() => navigate(`/formularioreferencia?id=${it.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="underline text-red-600 font-bold"
                    onClick={() => onDelete(it.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}

            {!loading && items.length === 0 && (
              <tr>
                <td className="px-6 py-6" colSpan="9">
                  No hay referencias. Crea una con “+ Nuevo”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
