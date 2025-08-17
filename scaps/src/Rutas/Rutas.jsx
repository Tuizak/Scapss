import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Login } from '../Componentes/Login'
import { Navbar } from '../Componentes/Navbar'
import { RutasPriv } from './RutasPriv'
import { Info } from '../Paginas/Info'
import { ViewItem } from '../Paginas/ViewItem'
import { Dashboard } from '../Paginas/Dashboard'


export const Rutas = () => {
  return (
   <>
   <Routes>
    <Route path='/' element={<Navbar/>}>
    <Route path='/' element={<Dashboard/>}/>
    <Route path='/Login' element={<Login/>}/>
    <Route path='/ViewItem' element={<ViewItem/>}/>
    <Route path='/Info' element={<Info/>}/>
    </Route>
   </Routes>
   </>
  )
}
