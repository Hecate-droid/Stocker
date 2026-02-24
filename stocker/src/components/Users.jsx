import { useEffect, useState } from "react";
import { SideBar } from "./SideBar";
import { usersApi } from "../services/users";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await usersApi.list();
      setUsers(data);
    } catch (e) {
      setError(e.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <SideBar />
      <h1 className="ml-82 text-3xl font-bold">Usuarios</h1>

      {error && (
        <div className="ml-82 mt-3 text-red-600 font-semibold">
          {error} (Tip: solo ADMIN puede ver usuarios. Usa admin@stocker.com / admin123)
        </div>
      )}
      {loading && <div className="ml-82 mt-3">Cargando...</div>}

      <div className="ml-72 mr-10">
        <table className="min-w-full border-collapse mt-11 border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">Usuario</th>
              <th className="px-6 py-3 text-left">Rol</th>
              <th className="px-6 py-3 text-left">Activo</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{u.id}</td>
                <td className="px-6 py-4">{u.username}</td>
                <td className="px-6 py-4">{u.role}</td>
                <td className="px-6 py-4">{u.enabled ? "Sí" : "No"}</td>
              </tr>
            ))}
            {!loading && users.length === 0 && !error && (
              <tr><td className="px-6 py-6" colSpan="4">No hay usuarios.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
