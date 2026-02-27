import './App.css'
import Contador from './components/Contador'
import Formulario from './components/Formulario'
import ListaTareas from './components/ListaTareas'
import RetoClase from './components/RetoClase'
import Card from './components/Card'

function App() {
  return (
    <>
      <h1>Uso de Estados en React</h1>

      <Card titulo="Contador">
        <Contador />
      </Card>

      <Card titulo="Formulario">
        <Formulario />
      </Card>

      <Card titulo="Lista de tareas">
        <ListaTareas />
      </Card>

      {<Card titulo="Reto en clase">
        <RetoClase />
      </Card>}

    </>
  )
}

export default App
