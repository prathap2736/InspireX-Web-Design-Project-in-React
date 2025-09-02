import React from "react"
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from "./Pages/home";
import Services from "./Pages/Services";
import Work from "./Pages/Work";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/services" element={<Services/>}></Route>
        <Route path="/work" element={<Work />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
