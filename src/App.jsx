import { useState } from 'react'
import Layout from './components/Layout'
import Display from './components/Display'
import Boton from './components/Boton'

function App() {
  const [pantalla, setPantalla] = useState('')

  return (
    <Layout>
      <Display actual={pantalla} />
      <Boton texto="C" className="col-2" />
      <Boton texto="←" />
      <Boton texto="%" className="operador" />
      <Boton texto="7" className="numero" />
      <Boton texto="8" className="numero" />
      <Boton texto="9" className="numero" />
      <Boton texto="X" className="operador" />
      <Boton texto="4" className="numero" />
      <Boton texto="5" className="numero" />
      <Boton texto="6" className="numero" />
      <Boton texto="-" className="operador" />
      <Boton texto="1" className="numero" />
      <Boton texto="2" className="numero" />
      <Boton texto="3" className="numero" />
      <Boton texto="+" className="operador" />
      <Boton texto="0" className="col-2 numero" />
      <Boton texto="." className="numero" />
      <Boton texto="=" className="operador" />
    </Layout>
  )
}

export default App
