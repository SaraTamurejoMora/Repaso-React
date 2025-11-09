import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Presentacion from './componentes/Presentacion'
import Temas from './componentes/Temas'
import FormulariRegistre from './componentes/Form2'


function App() {

  return (
    <div>
      <Presentacion></Presentacion>
      <Temas></Temas>
      <FormulariRegistre></FormulariRegistre>

    </div>

  )
}

export default App
