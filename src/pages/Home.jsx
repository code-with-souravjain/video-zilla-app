import React from 'react'
import Banner from '../components/Banner'
import About from '../components/About'
import Cards from '../components/Cards'
import Reviews from '../components/Reviews'
import CalltoAction from '../components/CalltoAction'
import Portfolio from '../components/Portfolio'

const Home = () => {
  return (
    <div>

        <Banner/>
        <About/>
        <Cards/>
        <Portfolio/>
        <CalltoAction/>
        <Reviews/>
    </div>
  )
}

export default Home
