import { SideBar } from "./SideBar";

export default function HomePage() {
  return (
    <div className="flex flex-col ">

      <div className="">
        <SideBar/>
      </div>

      <div className="flex flex-col items-center justify-center text-left">
        <img src="../../public/img/Logo Stocker.svg" alt="" 
          className=""
        />
        <div className="">

        <h1 className="mt-20 text-4xl text-buttons font-bold">Hola, usuario!</h1>
        <p className="mt-5 text-2xl justify-center">
          Stocker está listo para ayudarte a tener tu inventario 
          bajo control. 
        </p>
        <p className="text-2xl">¡Vamos allá!</p>
        </div>
      </div>

    </div>
  )
}
