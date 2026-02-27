import { useState } from "react"

function Formulario() {
  const [nombre, setNombre] = useState("")
  const [mes, setMes] = useState("mes")

  return (
    <div>
      <h2>Manejo de Input</h2>
      <input
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input type="text"
      placeholder="en que mes naciste"
      valuer={mes}
      onChange={(e) => setMes(e.target.value)}  />

      <h2>Hola {nombre}  naciste en el mes {mes}</h2>
    </div>
  )
}

export default Formulario