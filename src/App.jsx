import './App.css'
import { Route, BrowserRouter, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import { skills, projects } from './data/portofolio'


function App() {  
  
  return (
    <>
    <BrowserRouter>

      <main className="relative mx-auto box-border flex min-h-screen w-full max-w-[1444px] flex-col gap-4 overflow-x-hidden p-4">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills skills={skills} projects={projects} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

      </main>

    </BrowserRouter>
    
    
    </>
  )
}

export default App
