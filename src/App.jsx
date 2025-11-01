import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Education from './pages/Education'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import ChatBox from './components/ChatBox'

export default function App(){
  return (
    <div className="hacker-body">
      <header className="header">
        <div className="brand">
          <div className="matrix">om@shadow</div>
          <a className="linkedin" href="https://www.linkedin.com/in/om-dongare-b4637b28a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <nav className="nav">
          <Link to="/">home</Link>
          <Link to="/about">about</Link>
          <Link to="/education">education</Link>
          <Link to="/projects">projects</Link>
          <Link to="/contact">contact</Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/education" element={<Education/>} />
          <Route path="/projects" element={<Projects/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </main>

      <ChatBox />
    </div>
  )
}
