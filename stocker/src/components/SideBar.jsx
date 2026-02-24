import { Link, useNavigate } from "react-router-dom"
import { logout } from "../services/auth"

export const SideBar = () => {
  const navigate = useNavigate();
  const onLogout = (e) => {
    e.preventDefault();
    logout();
    navigate("/");
  };

  return (
    <div className="w-64 bg-menu fixed h-full px-4 py-2">
        <div className="my-2 mb-4 mt-15 text-center">
            <h1 className="text-1xl text-gray-300 ">ADMINISTRAR </h1>
        </div>

        <ul className="mt-3 text-white font-bold">
            <li className="mb-2 rounded hover:text-buttons hover:shadow hover:bg-text py-2">
                <Link to="/inicio" className="px-3">
                    <img src="../../public/img/Icono Inicio.svg" alt="" 
                        className="inline-block w-6 h-6 mr-2 -mt-2"
                    />
                    Inicio
                </Link>    
            </li>

            <li className="mb-2 rounded hover:text-buttons hover:shadow hover:bg-text py-2">
                <Link to="/references" className="px-3">
                    <img src="../../public/img/Icono Referencia.svg" alt="" 
                        className="inline-block w-6 h-6 mr-2 -mt-2"
                    />
                    Referencias
                </Link>    
            </li>

            <li className="mb-2 rounded hover:text-buttons hover:shadow hover:bg-text py-2">
                <Link to="/inventory" className="px-3">
                    <img src="../../public/img/IconoToma Inventario.svg" alt="" 
                        className="inline-block w-6 h-6 mr-2 -mt-2"
                    />
                    Toma de inventarios
                </Link>    
            </li>

            <li className="mb-2 rounded hover:text-buttons hover:shadow hover:bg-text py-2">
                <Link to="/wineries" className="px-3">
                    <img src="../../public/img/Icono Bodega.svg" alt="" 
                        className="inline-block w-6 h-6 mr-2 -mt-2"
                    />
                    Bodegas
                </Link>    
            </li>
            
            <li className="mb-2 rounded hover:text-buttons hover:shadow hover:bg-text py-2">
                <Link to="/users" className="px-3">
                    <img src="../../public/img/Icono Usuario.svg" alt="" 
                        className="inline-block w-6 h-6 mr-2 -mt-2"
                    />
                    Usuarios
                </Link>
            </li>

            <li className="mb-2 rounded hover:text-buttons hover:shadow hover:bg-text py-2">
                <Link href="/reports" className="px-3">
                    <img src="../../public/img/Icono Reporte.svg" alt="" 
                        className="inline-block w-6 h-6 mr-2 -mt-2"
                    />
                    Reportes
                </Link>                
            </li>


            <div className="my-2 mb-4 mt-10">
                <h1 className="text-2x text-center text-gray-300 font-bold">PREFERENCIAS </h1>
            </div>
             <li className="mb-2 rounded hover:text-buttons hover:shadow hover:bg-text py-2">
                <a href="" className="px-3">
                    <img src="../../public/img/Icono Configuraciones.svg" alt="" 
                        className="inline-block w-6 h-6 mr-2 -mt-2"
                    />
                    Configuraciones
                </a>                
            </li>

             <li className="mb-2 rounded hover:text-buttons hover:shadow hover:bg-text py-2">
                <a href="" className="px-3">
                    <img src="../../public/img/Icono Seguridad.svg" alt="" 
                        className="inline-block w-6 h-6 mr-2 -mt-2"
                    />
                    Seguridad
                </a>                
            </li>

<li className="mb-2 mt-6 rounded hover:text-buttons hover:shadow hover:bg-text py-2">
    <a href="/" onClick={onLogout} className="px-3">
        <img src="../../public/img/Icono Exit.svg" alt=""
            className="inline-block w-6 h-6 mr-2 -mt-2"
        />
        Salir
    </a>
</li>
        </ul>
    </div>

)
}
