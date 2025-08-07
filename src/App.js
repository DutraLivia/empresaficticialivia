import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Servico from "./pages/Servico"
import Contato from "./pages/Contato"
import NavBar from "./componentes/NavBar"
import Footer from "./componentes/Footer"
import Banner from "./componentes/Banner"
 
const App = () => {
  return(
    <div>
      <BrowserRouter>
      <NavBar />
      <Banner />
 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servico" element={<Servico />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="*" element={<div>Página não encontrada!</div>} />
      </Routes>
 
      <Footer />
      </BrowserRouter>
    </div>
  )
}
export default App
 