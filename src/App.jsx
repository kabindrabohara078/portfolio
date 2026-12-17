import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Connect from './pages/Connect'
import Resume from './pages/Resume'
import Project from './pages/Project'
import Experience from './pages/Experience'
import About from './pages/About'
import Menu from './components/Menu'

const App = () => {
  const [menu, setMenu] = useState(false);

  return (
    <BrowserRouter>
      <div className='app-main'>
        <div className="header">
          <Header menu={menu} setMenu={setMenu}/>
        </div>

        {menu && (
          <>
            <div className="menu-overlay" onClick={() => setMenu(false)}></div>
            <div className="menu-container">
              <Menu menu={menu} setMenu={setMenu}/>
            </div>
          </>
        )}

        <div className="content" onClick={() => setMenu(false)}>
          <Routes>
            <Route path='/' element={<About/>}/>
            <Route path='/resume' element={<Resume/>}/>
            <Route path='/projects' element={<Project/>}/>
            <Route path='/experience' element={<Experience/>}/>
            <Route path='/contacts' element={<Connect/>}/>
          </Routes>
        </div>

        <div className="footer">
          <Footer/>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App