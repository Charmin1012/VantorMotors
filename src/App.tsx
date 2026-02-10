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
    <>
     <Router>
      <div className="app">
        <Header />
        <main className="">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/compare" element={<Compare />} />
          </Routes>
        </main>
        {/* <Footer /> */}
      </div>
    </Router>
    </>
  )
}

export default App
