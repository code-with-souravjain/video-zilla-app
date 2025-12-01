import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import About from '../components/About'
import Cards from '../components/Cards'
import Reviews from '../components/Reviews'
import Footer from '../components/Footer'
import CalltoAction from '../components/CalltoAction'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Banner/>
        <About/>
        <Cards/>
        <CalltoAction/>
        <Reviews/>
        <Footer/>
    </div>
  )
}

export default Home
