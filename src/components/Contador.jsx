import { useState } from "react"

function Contador() {
  const [numero, setNumero] = useState(0)

  const aumentar = () => {
    setNumero(numero + 1)
  }

  const disminuir = () => {
    setNumero(Math.max(numero - 1, 0))
  }

  const reseat = () => {
    setNumero(numero == 0)
  }

  return (
    <div>
      <h2 style={{ color: numero < 0 ? "red" : numero > 10? "green" : "black"}}>{numero}</h2>

      {numero===10 && ( <p>llegaste a 10</p>
        )}

      <button onClick={aumentar}>Aumentar</button>
      <button onClick={disminuir}>Disminuir</button>
      <button onClick={reseat}>repetir</button>
    </div>
  )
}

export default Contador