import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Navbar from './Components/Navbar'
import Cart from './Evaluation/Cart'
import Page1 from './Evaluation/Page1'
import Page2 from './Evaluation/Page2'
import Page3 from './Evaluation/Page3'
import Page4 from './Evaluation/Page4'
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Page1 />} />
        <Route path='/abcd/:foodname' element={<Page2 />} />
        <Route path='/xyz/:id' element={<Page3 />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/buynow' element={<Page4 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
