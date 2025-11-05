import ReactDOM from "react-dom/client"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Potfolio } from "./Pages/Potfolio"

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Potfolio />} />
      </Routes>
    </BrowserRouter>
  )
}

