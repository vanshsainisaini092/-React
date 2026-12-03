import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  //hooke
  const [color, setColor] = useState("olive");

  return (
    <div className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      <div className=" fixed flex flex-wrap justify-center botom-12 inset-x-0 px-2 ">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white  px-3 py-3 rounded-3xl">

          <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            onClick={() => setColor("red")}
            style={{ backgroundColor: "red" }}
          >Red</button>

          <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            onClick={() => setColor("Blue")}
            style={{ backgroundColor: "blue" }}
          >Blue</button>

          <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            onClick={() => setColor("Orange")}
            style={{ backgroundColor: "orange" }}
          >Orange</button>

          <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            onClick={() => setColor("Green")}
            style={{ backgroundColor: "green" }}
          >Green</button>

          <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            onClick={() => setColor("Aqua")}
            style={{ backgroundColor: "aqua" }}
          >Aqua</button>

          <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            onClick={() => setColor("Black")}
            style={{ backgroundColor: "#000" }}
          >black</button>

        </div>
      </div>
    </div>
  )
}

export default App;
