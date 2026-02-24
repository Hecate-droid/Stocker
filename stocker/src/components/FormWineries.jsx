import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { SideBar } from "./SideBar";
import { warehousesApi } from "../services/warehouses";

export default function FormWineries() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");

  const [form, setForm] = useState({ name: "", code: "", address: "", active: true });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await warehousesApi.get(id);
        setForm({
          name: data.name || "",
          code: data.code || "",
          address: data.address || "",
          active: Boolean(data.active),
        });
      } catch (e) {
        setError(e.message || "Error");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (id) await warehousesApi.update(id, form);
      else await warehousesApi.create(form);
      navigate("/wineries");
    } catch (e2) {
      setError(e2.message || "Error");
    }
  };

  return (
    <div>
      <SideBar />
      <h1 className="text-3xl text-center font-bold">
        {id ? "Editar Bodega" : "Nueva Bodega"}
      </h1>

      {loading && <div className="text-center mt-4">Cargando...</div>}
      {error && <div className="text-center mt-4 text-red-600 font-semibold">{error}</div>}

      <form className="flex items-center justify-center mt-10" onSubmit={onSubmit}>
        <div className="mb-5 flex flex-col gap-4 w-1/3">
          <label className="text-gray-700 font-semibold">Nombre*</label>
          <input className="border rounded p-2" value={form.name} onChange={(e) => set("name", e.target.value)} required />

          <label className="text-gray-700 font-semibold">Código</label>
          <input className="border rounded p-2" value={form.code} onChange={(e) => set("code", e.target.value)} />

          <label className="text-gray-700 font-semibold">Dirección</label>
          <input className="border rounded p-2" value={form.address} onChange={(e) => set("address", e.target.value)} />

          <label className="text-gray-700 font-semibold">Activa</label>
          <select className="border rounded p-2" value={form.active ? "true" : "false"} onChange={(e) => set("active", e.target.value === "true")}>
            <option value="true">Sí</option>
            <option value="false">No</option>
          </select>

          <div className="flex gap-3 mt-4">
            <button type="submit" className="bg-menu hover:bg-buttons text-white font-bold px-6 py-2 rounded-full">
              Guardar
            </button>
            <button type="button" onClick={() => navigate("/wineries")} className="bg-gray-200 hover:bg-gray-300 font-bold px-6 py-2 rounded-full">
              Cancelar
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
