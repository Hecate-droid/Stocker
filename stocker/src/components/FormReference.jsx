import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { SideBar } from "./SideBar";
import { itemsApi } from "../services/items";

export default function FormReference() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");

  const [form, setForm] = useState({
    barcode: "",
    name: "",
    presentation: "",
    category: "",
    ivaPercent: 19,
    minStock: 0,
    unitsPerPack: 1,
    active: true,
    imageUrl: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await itemsApi.get(id);
        setForm({
          barcode: data.barcode || "",
          name: data.name || "",
          presentation: data.presentation || "",
          category: data.category || "",
          ivaPercent: data.ivaPercent ?? 0,
          minStock: data.minStock ?? 0,
          unitsPerPack: data.unitsPerPack ?? 1,
          active: Boolean(data.active),
          imageUrl: data.imageUrl || "",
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
      if (id) await itemsApi.update(id, form);
      else await itemsApi.create(form);
      navigate("/references");
    } catch (e2) {
      setError(e2.message || "Error");
    }
  };

  return (
    <div>
      <SideBar />
      <h1 className="text-3xl text-center font-bold">
        {id ? "Editar Referencia" : "Nueva Referencia"}
      </h1>

      {loading && <div className="text-center mt-4">Cargando...</div>}
      {error && <div className="text-center mt-4 text-red-600 font-semibold">{error}</div>}

      <form className="flex items-center justify-center mt-10" onSubmit={onSubmit}>
        <div className="mb-5 flex flex-col gap-4 w-1/3">
          <label className="text-gray-700 font-semibold">Código de barras</label>
          <input className="border rounded p-2" value={form.barcode} onChange={(e) => set("barcode", e.target.value)} />

          <label className="text-gray-700 font-semibold">Nombre*</label>
          <input className="border rounded p-2" value={form.name} onChange={(e) => set("name", e.target.value)} required />

          <label className="text-gray-700 font-semibold">Presentación</label>
          <input className="border rounded p-2" value={form.presentation} onChange={(e) => set("presentation", e.target.value)} />

          <label className="text-gray-700 font-semibold">Categoría</label>
          <input className="border rounded p-2" value={form.category} onChange={(e) => set("category", e.target.value)} />

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-gray-700 font-semibold">% IVA</label>
              <input type="number" className="border rounded p-2 w-full" value={form.ivaPercent}
                     onChange={(e) => set("ivaPercent", Number(e.target.value))} />
            </div>
            <div className="flex-1">
              <label className="text-gray-700 font-semibold">Stock mínimo</label>
              <input type="number" className="border rounded p-2 w-full" value={form.minStock}
                     onChange={(e) => set("minStock", Number(e.target.value))} />
            </div>
            <div className="flex-1">
              <label className="text-gray-700 font-semibold">Unidades x pack</label>
              <input type="number" className="border rounded p-2 w-full" value={form.unitsPerPack}
                     onChange={(e) => set("unitsPerPack", Number(e.target.value))} />
            </div>
          </div>

          <label className="text-gray-700 font-semibold">Imagen URL</label>
          <input className="border rounded p-2" value={form.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} />

          <label className="text-gray-700 font-semibold">Activo</label>
          <select className="border rounded p-2" value={form.active ? "true" : "false"} onChange={(e) => set("active", e.target.value === "true")}>
            <option value="true">Sí</option>
            <option value="false">No</option>
          </select>

          <div className="flex gap-3 mt-4">
            <button type="submit" className="bg-menu hover:bg-buttons text-white font-bold px-6 py-2 rounded-full">
              Guardar
            </button>
            <button type="button" onClick={() => navigate("/references")} className="bg-gray-200 hover:bg-gray-300 font-bold px-6 py-2 rounded-full">
              Cancelar
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
