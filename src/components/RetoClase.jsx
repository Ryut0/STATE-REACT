import { useState, useEffect } from "react"

const retos = [
"Cambiar color del contador cuando sea mayor a 10",
"Agregar borde al contador",
"Agregar otro input la formulario y mostrar su contenido",
"Cambiar el fondo de la página",
"Agregar sombra a las cards",
"Hacer botones más grandes",
"Cambiar fuente del título",
"Agregar espacio entre componentes",
"Cambiar color del botón al pasar el mouse",
"Mostrar el contador en rojo si es negativo",
"Agregar botón Reset al contador",
"No permitir números negativos",
"Mostrar mensaje cuando llegue a 10",
"No permitir tareas vacías",
"Mostrar cantidad de tareas",
"Convertir input a mayúsculas al presioanr el boton de agregar",
"Botón para eliminar tareas",
"Mostrar mensaje si no hay tareas",
"Deshabilitar botón si input vacío",
"Agregar botón disminuir y aumentar x2",
"Borrar todas las tareas",
"Mostrar fecha de tarea",
"Marcar tarea como completada",
"Contar tareas completadas",
"Cambiar color de tarea completada",
"Ordenar tareas",
"Animar botones",
"Contador máximo 20",
"Separar lista en componente",
"Agregar un mensaje dinámico que cambie según el valor del contador (ej: bajo, medio, alto)",
"Cambiar el color del contador cuando el número sea par o impar",
"Agregar un botón para ordenar las tareas alfabéticamente",
"Hacer que el formulario muestre un mensaje de éxito temporal al enviar datos",
"Agregar un contador de caracteres en el input del formulario",
"Permitir editar una tarea existente en la lista",
"Agregar un botón que oculte o muestre la lista de tareas",
"Agregar una animación simple cuando se agregue una tarea nueva",
"Crear un estado que permita cambiar entre modo claro y modo oscuro",
"Agregar un botón para marcar todas las tareas como completadas",
"Mostrar el total de clics que se han hecho en el contador desde que se abrió la página",
"Crear un botón que genere un número aleatorio y lo sume al contador",
"Agregar un filtro para ver: todas, completadas o pendientes",
"Cambiar el título de la página según la cantidad de tareas (document.title)",
"Crear un pequeño indicador visual de carga (loading) al agregar una tarea."
]

function RetoClase() {
  const totalEstudiantes = 29
  const tiempoInicial = 300 // 5 minutos

  const [estudiante, setEstudiante] = useState(null)
  const [reto, setReto] = useState(null)
  const [usadosEstudiantes, setUsadosEstudiantes] = useState([])
  const [usadosRetos, setUsadosRetos] = useState([])
  const [historial, setHistorial] = useState([])
  const [girando, setGirando] = useState(false)
  const [tiempo, setTiempo] = useState(tiempoInicial)
  const [timerActivo, setTimerActivo] = useState(false)
  const [modoProyector, setModoProyector] = useState(false)

  const elegir = () => {
    if (usadosEstudiantes.length === totalEstudiantes) {
      alert("Todos los estudiantes ya participaron")
      return
    }

    setGirando(true)

    setTimeout(() => {
      let nuevoEstudiante
      let nuevoReto

      do {
        nuevoEstudiante = Math.floor(Math.random() * totalEstudiantes) + 1
      } while (usadosEstudiantes.includes(nuevoEstudiante))

      do {
        nuevoReto = Math.floor(Math.random() * retos.length)
      } while (usadosRetos.includes(nuevoReto))

      setEstudiante(nuevoEstudiante)
      setReto(nuevoReto)

      setUsadosEstudiantes([...usadosEstudiantes, nuevoEstudiante])
      setUsadosRetos([...usadosRetos, nuevoReto])

      setHistorial([
        ...historial,
        { estudiante: nuevoEstudiante, reto: retos[nuevoReto] }
      ])

      setTiempo(tiempoInicial)
      setTimerActivo(true)
      setGirando(false)
    }, 1500)
  }

  useEffect(() => {
    let intervalo

    if (timerActivo && tiempo > 0) {
      intervalo = setInterval(() => {
        setTiempo((prev) => prev - 1)
      }, 1000)
    }

    if (tiempo === 0) {
      setTimerActivo(false)
      alert("⏰ Tiempo terminado")
    }

    return () => clearInterval(intervalo)
  }, [timerActivo, tiempo])

  const reset = () => {
    setEstudiante(null)
    setReto(null)
    setUsadosEstudiantes([])
    setUsadosRetos([])
    setHistorial([])
    setTimerActivo(false)
    setTiempo(tiempoInicial)
  }

  const progreso = (usadosEstudiantes.length / totalEstudiantes) * 100

  const formatoTiempo = () => {
    const min = Math.floor(tiempo / 60)
    const seg = tiempo % 60
    return `${min}:${seg.toString().padStart(2, "0")}`
  }

  return (
    <div className={`ruleta-container ${modoProyector ? "proyector" : ""}`}>
      <h2>Ruleta de Retos</h2>

      <div className={`ruleta ${girando ? "spin" : ""}`}>🎯</div>

      <div className="botones">
        <button onClick={elegir}>Girar ruleta</button>
        <button onClick={reset}>Reset</button>
        <button onClick={() => setModoProyector(!modoProyector)}>
          Modo Proyector
        </button>
      </div>

      {estudiante && (
        <div className="resultado">
          <h3>Estudiante {estudiante}</h3>
          <p>{retos[reto]}</p>
        </div>
      )}

      {timerActivo && (
        <div className="timer">
          ⏱ Tiempo: {formatoTiempo()}
        </div>
      )}

      <div className="progreso">
        <div className="barra" style={{ width: `${progreso}%` }}></div>
      </div>
      <p>{usadosEstudiantes.length} / {totalEstudiantes} estudiantes</p>

      <div className="lista-estudiantes">
        {Array.from({ length: totalEstudiantes }, (_, i) => {
          const num = i + 1
          const participo = usadosEstudiantes.includes(num)
          return (
            <span
              key={num}
              className={participo ? "participado" : ""}
            >
              {num}
            </span>
          )
        })}
      </div>

      <div className="historial">
        <h3>Historial</h3>
        <ul>
          {historial.map((item, index) => (
            <li key={index}>
              Estudiante {item.estudiante} → {item.reto}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default RetoClase