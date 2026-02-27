import { useState, useEffect } from "react"

function ListaTareas() {
  const [tarea, setTarea] = useState("")
  const [tareas, setTareas] = useState([])
  const [mostrarLista, setMostrarLista] = useState(true)
  const [mensajeExito, setMensajeExito] = useState(false)
  const [modoOscuro, setModoOscuro] = useState(false)
  const [filtro, setFiltro] = useState("todas")
  const [loading, setLoading] = useState(false)

  // contador extra
  const [contador, setContador] = useState(0)
  const [clicks, setClicks] = useState(0)

  // editar
  const [editIndex, setEditIndex] = useState(null)

  // título dinámico
  useEffect(() => {
    document.title = `Tareas (${tareas.length})`
  }, [tareas.length])

  // mensaje dinámico contador
  const mensajeContador =
    contador < 5 ? "Bajo" : contador < 10 ? "Medio" : "Alto"

  // agregar tarea
  const agregarTarea = () => {
    if (tarea.trim() === "") return
    if (tareas.length >= 20) {
      alert("Máximo 20 tareas")
      return
    }

    setLoading(true)

    setTimeout(() => {
      if (editIndex !== null) {
        const nuevas = [...tareas]
        nuevas[editIndex].texto = tarea
        setTareas(nuevas)
        setEditIndex(null)
      } else {
        const nuevaTarea = {
          texto: tarea,
          fecha: new Date(),
          completada: false,
          animar: true
        }
        setTareas([...tareas, nuevaTarea])
      }

      setTarea("")
      setMensajeExito(true)
      setLoading(false)

      setTimeout(() => setMensajeExito(false), 2000)
    }, 500)
  }

  const eliminarTarea = (indexEliminar) => {
    setTareas(tareas.filter((_, i) => i !== indexEliminar))
  }

  const toggleCompletada = (index) => {
    const nuevas = [...tareas]
    nuevas[index].completada = !nuevas[index].completada
    setTareas(nuevas)
  }

  const borrarTodas = () => setTareas([])

  // ordenar alfabéticamente
  const ordenarAlfabetico = () => {
    const ordenadas = [...tareas].sort((a, b) =>
      a.texto.localeCompare(b.texto)
    )
    setTareas(ordenadas)
  }

  // marcar todas
  const marcarTodas = () => {
    setTareas(tareas.map(t => ({ ...t, completada: true })))
  }

  // sumar número aleatorio
  const sumarRandom = () => {
    const n = Math.floor(Math.random() * 10) + 1
    setContador(c => c + n)
  }

  // filtro
  const tareasFiltradas = tareas.filter(t => {
    if (filtro === "completadas") return t.completada
    if (filtro === "pendientes") return !t.completada
    return true
  })

  const tareasCompletadas = tareas.filter(t => t.completada).length

  return (
    <div className={modoOscuro ? "contenedor oscuro" : "contenedor"}>
      
      <button onClick={() => setModoOscuro(!modoOscuro)}>
        {modoOscuro ? "☀️ Claro" : "🌙 Oscuro"}
      </button>

      
      <h2
        style={{
          color: contador % 2 === 0 ? "blue" : "orange"
        }}
      >
        Contador: {contador} ({mensajeContador})
      </h2>

      <button
        onClick={() => {
          setContador(c => c + 1)
          setClicks(c => c + 1)
        }}
      >
        +1
      </button>

      <button onClick={sumarRandom}>🎲 Random</button>

      <p>Total clics: {clicks}</p>

      <hr />

      
      <input
        value={tarea}
        maxLength={50}
        onChange={(e) => setTarea(e.target.value.toUpperCase())}
        placeholder="Escribe una tarea"
      />

      <small>{tarea.length}/50 caracteres</small>

      <button onClick={agregarTarea}>
        {editIndex !== null ? "Guardar" : "Agregar"}
      </button>

      {loading && <p>⏳ Guardando...</p>}
      {mensajeExito && <p style={{ color: "green" }}>✅ Guardado</p>}

      <br />

      
      <button onClick={ordenarAlfabetico}>🔤 Ordenar A-Z</button>
      <button onClick={marcarTodas}>✅ Completar todas</button>
      <button onClick={() => setMostrarLista(!mostrarLista)}>
        👁️ Mostrar/Ocultar
      </button>

      {tareas.length > 0 && (
        <button onClick={borrarTodas}>🗑️ Borrar todas</button>
      )}

      
      <div>
        <button onClick={() => setFiltro("todas")}>Todas</button>
        <button onClick={() => setFiltro("completadas")}>
          Completadas
        </button>
        <button onClick={() => setFiltro("pendientes")}>
          Pendientes
        </button>
      </div>

      <p>Total: {tareas.length}</p>
      <p>Completadas: {tareasCompletadas}</p>

      {mostrarLista && (
        tareasFiltradas.length === 0 ? (
          <p style={{ color: "red" }}>No hay tareas</p>
        ) : (
          <Lista
            tareas={tareasFiltradas}
            eliminarTarea={eliminarTarea}
            toggleCompletada={toggleCompletada}
            setTarea={setTarea}
            setEditIndex={setEditIndex}
          />
        )
      )}
    </div>
  )
}

function Lista({
  tareas,
  eliminarTarea,
  toggleCompletada,
  setTarea,
  setEditIndex
}) {
  return (
    <ul>
      {tareas.map((t, index) => (
        <li
          key={index}
          style={{
            textDecoration: t.completada ? "line-through" : "none",
            color: t.completada ? "gold" : "black",
            animation: t.animar ? "fadeIn 0.4s ease" : "none"
          }}
        >
          <span
            style={{ cursor: "pointer" }}
            onClick={() => toggleCompletada(index)}
          >
            {t.texto}
          </span>

          <small> ({t.fecha.toLocaleDateString()}) </small>

          <button onClick={() => {
            setTarea(t.texto)
            setEditIndex(index)
          }}>
            ✏️
          </button>

          <button onClick={() => eliminarTarea(index)}>
            ❌
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ListaTareas













