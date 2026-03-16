import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Compare from "./pages/Compare";
import Artura from "./pages/Artura";
import ArturaConfigurator from "./pages/ArturaConfigurator";
function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <div className="app min">
        <div className="z-[9999] fixed w-full top-0 left-0">
          <Header />
        </div>
        
        <main className="z-0 min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/compare" element={<Compare />} />
            
            <Route path="/model/artura/configurator" element={<ArturaConfigurator />} />
            <Route path="/model/artura" element={<Artura />} />
            <Route path="/model/spider" element={<Artura />} />
            <Route path="/model/w1" element={<Artura />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  )
}

export default App
