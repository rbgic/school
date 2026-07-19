import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import About from "./pages/About"
import Admissions from "./pages/Admissions.tsx"
import Academics from "./pages/Academics.tsx"
import News from "./pages/News.tsx"

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
