import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../services/auth";

/**
 * Pantalla de Login.
 * - Consume el servicio web Java (AA5-EV01): /api/auth/login
 * - Incluye registro rápido (para demo).
 */
export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("admin@stocker.com");
  const [password, setPassword] = useState("admin123");
  const [mode, setMode] = useState("login"); // login | register
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(username, password);
      } else {
        await register(username, password);
      }
      navigate("/inicio");
    } catch (err) {
      setError(err.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      <div className="flex w-1/2">
        <img
          src="./../../public/img/Bodega.jpeg"
          alt=""
          className="bg-cover h-screen w-screen"
        />
      </div>

      <form onSubmit={onSubmit} className="flex flex-col mt-10 items-center w-1/2">
        <img src="../../public/img/Logo Stocker.svg" alt="Stocker" className="w-58 mt-12" />
        <h2 className="text-2xl font-bold mt-6">{mode === "login" ? "Iniciar sesión" : "Crear cuenta"}</h2>

        <div className="mt-8 w-3/4">
          <label className="block text-sm font-semibold mb-2">Usuario</label>
          <input
            className="w-full border rounded p-2"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="correo@stocker.com"
            required
          />
        </div>

        <div className="mt-4 w-3/4">
          <label className="block text-sm font-semibold mb-2">Contraseña</label>
          <input
            type="password"
            className="w-full border rounded p-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            required
          />
        </div>

        {error && (
          <div className="mt-4 w-3/4 text-red-600 font-semibold">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-8 bg-menu hover:bg-buttons text-white font-bold px-6 py-2 rounded-full disabled:opacity-60"
        >
          {loading ? "Procesando..." : (mode === "login" ? "Entrar" : "Registrarme")}
        </button>

        <button
          type="button"
          className="mt-4 text-menu font-bold underline"
          onClick={() => setMode(mode === "login" ? "register" : "login")}
        >
          {mode === "login" ? "¿No tienes cuenta? Regístrate" : "Ya tengo cuenta, iniciar sesión"}
        </button>

        <p className="mt-10 text-sm text-gray-500 w-3/4">
          Demo rápida: usuario admin@stocker.com / admin123 (seed del backend).
        </p>
      </form>
    </div>
  );
}
