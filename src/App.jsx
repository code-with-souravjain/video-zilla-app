import React from 'react'
import Home from './pages/Home'
import Master from "./master/Master";

import { Route, Routes } from 'react-router-dom'
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

const App = () => {
  return (
    // <div>
    //    <Home/>
    // </div>
    <Routes>
       <Route path="/" element={<Master />} >
          <Route index element={<Home />} />
          <Route path='/gallery' element={<Gallery/>} />
          <Route path='/contact-us' element={<Contact/>} />
       </Route>
    </Routes>
  )
}

export default App
