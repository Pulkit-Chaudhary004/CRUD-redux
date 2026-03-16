import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from "./Dashboard/Navbar"
import { Outlet } from 'react-router-dom'
import ModalForm from './Dashboard/ModalForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="container">
      <ModalForm />
      <Navbar />
      <Outlet />
      </div>
    </>
  )
}

export default App
