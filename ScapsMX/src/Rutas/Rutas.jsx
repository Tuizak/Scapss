import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Login } from '../Componentes/Login'
import { Navbar } from '../Componentes/Navbar'
import { Info } from '../Paginas/Info'
import { ViewItem } from '../Paginas/ViewItem'
import { Dashboard } from '../Paginas/Dashboard'
import { Contacto } from '../Paginas/Contacto'
import { Crear } from '../Admin/crear'
import { Productos } from '../Admin/Productos'

export const Rutas = () => {
  return (
   <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Dashboard/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/viewitem" element={<ViewItem/>} />
      <Route path="/info" element={<Info/>} />
      <Route path="/contacto" element={<Contacto/>} />
      <Route path="/Crear" element={<Crear/>} />
      <Route path="/Productos" element={<Productos/>} />
    </Routes>
   </>
  )
}