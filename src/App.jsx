import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import About from './components/About'
import Stores from './components/Stores'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {

  return (
    <div className={`min-h-screen`}>
      <Header/>
        <Hero />
        <Features />
        <About />
        <Stores />
        <Testimonials />
        <FAQ />
      <Footer />
    </div>
  )
}

export default App