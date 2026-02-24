import { useEffect, useState } from "react";
import { SideBar } from "./SideBar";
import { inventoryApi } from "../services/inventory";
import { itemsApi } from "../services/items";
import { warehousesApi } from "../services/warehouses";

export default function Inventory() {
  const [stock, setStock] = useState([]);
  const [movements, setMovements] = useState([]);
  const [items, setItems] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    type: "IN",
    itemId: "",
    fromWarehouseId: "",
    toWarehouseId: "",
    quantity: 1,
    note: "",
  });

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [s, m, it, wh] = await Promise.all([
        inventoryApi.stock(),
        inventoryApi.movements(),
        itemsApi.list(),
        warehousesApi.list(),
      ]);
      setStock(s);
      setMovements(m);
      setItems(it);
      setWarehouses(wh);
      if (!form.itemId && it.length) setForm((f) => ({ ...f, itemId: String(it[0].id) }));
      if (!form.toWarehouseId && wh.length) setForm((f) => ({ ...f, toWarehouseId: String(wh[0].id) }));
      if (!form.fromWarehouseId && wh.length) setForm((f) => ({ ...f, fromWarehouseId: String(wh[0].id) }));
    } catch (e) {
      setError(e.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        type: form.type,
        itemId: Number(form.itemId),
        quantity: Number(form.quantity),
        note: form.note || null,
      };

      if (form.type === "IN") {
        payload.toWarehouseId = Number(form.toWarehouseId);
      } else if (form.type === "OUT") {
        payload.fromWarehouseId = Number(form.fromWarehouseId);
      } else {
        payload.fromWarehouseId = Number(form.fromWarehouseId);
        payload.toWarehouseId = Number(form.toWarehouseId);
      }

      await inventoryApi.createMovement(payload);
      setForm((f) => ({ ...f, quantity: 1, note: "" }));
      await load();
      alert("Movimiento registrado");
    } catch (e2) {
      setError(e2.message || "Error");
    }
  };

  const whName = (id) => warehouses.find((w) => w.id === id)?.name || "-";
  const itemName = (id) => items.find((i) => i.id === id)?.name || "-";

  return (
    <div>
      <SideBar />
      <h1 className="ml-82 text-3xl font-bold">Inventario</h1>

      {error && <div className="ml-82 mt-3 text-red-600 font-semibold">{error}</div>}
      {loading && <div className="ml-82 mt-3">Cargando...</div>}

      <div className="ml-82 mt-6 mr-10 bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Registrar movimiento</h2>

        <form onSubmit={onSubmit} className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-bold">Tipo</label>
            <select className="border rounded p-2 w-full" value={form.type} onChange={(e) => set("type", e.target.value)}>
              <option value="IN">Entrada (IN)</option>
              <option value="OUT">Salida (OUT)</option>
              <option value="TRANSFER">Traslado (TRANSFER)</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-bold">Referencia</label>
            <select className="border rounded p-2 w-full" value={form.itemId} onChange={(e) => set("itemId", e.target.value)}>
              {items.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </div>

          <div>
            <label className="text-sm font-bold">Cantidad</label>
            <input type="number" min="1" className="border rounded p-2 w-full" value={form.quantity}
                   onChange={(e) => set("quantity", e.target.value)} />
          </div>

          {(form.type === "OUT" || form.type === "TRANSFER") && (
            <div>
              <label className="text-sm font-bold">Bodega origen</label>
              <select className="border rounded p-2 w-full" value={form.fromWarehouseId} onChange={(e) => set("fromWarehouseId", e.target.value)}>
                {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>
          )}

          {(form.type === "IN" || form.type === "TRANSFER") && (
            <div>
              <label className="text-sm font-bold">Bodega destino</label>
              <select className="border rounded p-2 w-full" value={form.toWarehouseId} onChange={(e) => set("toWarehouseId", e.target.value)}>
                {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>
          )}

          <div className="col-span-3">
            <label className="text-sm font-bold">Nota</label>
            <input className="border rounded p-2 w-full" value={form.note} onChange={(e) => set("note", e.target.value)} />
          </div>

          <div className="col-span-3 flex gap-3">
            <button type="submit" className="bg-menu hover:bg-buttons text-white font-bold px-6 py-2 rounded-full">
              Guardar
            </button>
            <button type="button" onClick={load} className="bg-gray-200 hover:bg-gray-300 font-bold px-6 py-2 rounded-full">
              Refrescar
            </button>
          </div>
        </form>
      </div>

      <div className="ml-82 mt-6 mr-10">
        <h2 className="text-xl font-bold mb-3">Stock actual</h2>
        <table className="min-w-full border-collapse border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">Bodega</th>
              <th className="px-6 py-3 text-left">Referencia</th>
              <th className="px-6 py-3 text-left">Cantidad</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {stock.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{s.warehouse?.name || whName(s.warehouse?.id)}</td>
                <td className="px-6 py-4">{s.item?.name || itemName(s.item?.id)}</td>
                <td className="px-6 py-4 font-bold">{s.quantity}</td>
              </tr>
            ))}
            {!loading && stock.length === 0 && (
              <tr><td className="px-6 py-6" colSpan="3">No hay stock aún. Registra un movimiento.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="ml-82 mt-6 mr-10 mb-10">
        <h2 className="text-xl font-bold mb-3">Movimientos</h2>
        <table className="min-w-full border-collapse border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">Tipo</th>
              <th className="px-6 py-3 text-left">Referencia</th>
              <th className="px-6 py-3 text-left">Origen</th>
              <th className="px-6 py-3 text-left">Destino</th>
              <th className="px-6 py-3 text-left">Cantidad</th>
              <th className="px-6 py-3 text-left">Nota</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {movements.slice().reverse().map((m) => (
              <tr key={m.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{m.type}</td>
                <td className="px-6 py-4">{m.item?.name || itemName(m.item?.id)}</td>
                <td className="px-6 py-4">{m.fromWarehouse?.name || "-"}</td>
                <td className="px-6 py-4">{m.toWarehouse?.name || "-"}</td>
                <td className="px-6 py-4 font-bold">{m.quantity}</td>
                <td className="px-6 py-4">{m.note || ""}</td>
              </tr>
            ))}
            {!loading && movements.length === 0 && (
              <tr><td className="px-6 py-6" colSpan="6">No hay movimientos aún.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
