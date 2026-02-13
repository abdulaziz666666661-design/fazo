import { useState } from 'react'
import './App.css'
import Navbar from './Components/Main/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Kategori from './Components/Home/Kategori'
import Home from './Pages/Home'
import Footer from './Components/Main/Footer'
import Brands from './Components/Main/Brands'

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar />

    <Routes>
      <Route path='kategori' element={<Kategori/>} />
      <Route path='/' element={<Home/>} />
    </Routes>
    <Brands />
    <Footer />
    
    </BrowserRouter>
    
      
    </>
  )
}

export default App
