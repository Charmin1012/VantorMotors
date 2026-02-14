import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//@ts-ignore
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Compare from "./pages/Compare";

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <div className="app min">
        {/* Header - MAX Z-INDEX */}
        <div className="z-[9999] fixed w-full top-0 left-0">
          <Header />
        </div>
        
        {/* Main Content - Proper spacing under header */}
        <main className="z-0 pt-20 min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/compare" element={<Compare />} />
          </Routes>
        </main>
        
        {/* Footer */}
        {/* <Footer /> */}
      </div>
    </Router>
  )
}

export default App
