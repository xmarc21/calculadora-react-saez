import { useState } from 'react'
import Layout from './components/Layout'
import Display from './components/Display'
import Boton from './components/Boton'

function App() {
  const [pantalla, setPantalla] = useState('')
  const [anterior, setAnterior] = useState('')

  function agregar(valor) {
    if (pantalla === 'Error') {
      setPantalla(valor)
    } else {
      setPantalla(pantalla + valor)
    }
  }

  function borrar() {
    setPantalla('')
    setAnterior('')
  }

  function borrarUltimo() {
    setPantalla(pantalla.slice(0, -1))
  }

  function calcular() {
    try {
      const resultado = eval(pantalla)
      if (resultado === undefined) {
        setPantalla('Error')
      } else {
        setAnterior(pantalla)
        setPantalla(String(resultado))
      }
    } catch {
      setPantalla('Error')
    }
  }

  return (
    <Layout>
      <Display anterior={anterior} actual={pantalla} />
      <Boton texto="C" className="col-2" manejarClick={borrar} />
      <Boton texto="←" manejarClick={borrarUltimo} />
      <Boton texto="%" className="operador" manejarClick={() => agregar('/')} />
      <Boton texto="7" className="numero" manejarClick={() => agregar('7')} />
      <Boton texto="8" className="numero" manejarClick={() => agregar('8')} />
      <Boton texto="9" className="numero" manejarClick={() => agregar('9')} />
      <Boton texto="X" className="operador" manejarClick={() => agregar('*')} />
      <Boton texto="4" className="numero" manejarClick={() => agregar('4')} />
      <Boton texto="5" className="numero" manejarClick={() => agregar('5')} />
      <Boton texto="6" className="numero" manejarClick={() => agregar('6')} />
      <Boton texto="-" className="operador" manejarClick={() => agregar('-')} />
      <Boton texto="1" className="numero" manejarClick={() => agregar('1')} />
      <Boton texto="2" className="numero" manejarClick={() => agregar('2')} />
      <Boton texto="3" className="numero" manejarClick={() => agregar('3')} />
      <Boton texto="+" className="operador" manejarClick={() => agregar('+')} />
      <Boton texto="0" className="col-2 numero" manejarClick={() => agregar('0')} />
      <Boton texto="." className="numero" manejarClick={() => agregar('.')} />
      <Boton texto="=" className="operador" manejarClick={calcular} />
    </Layout>
  )
}

export default App
