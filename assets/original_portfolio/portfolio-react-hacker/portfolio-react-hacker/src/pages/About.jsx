import React from 'react'
import om from '../assets/om.jpg'

export default function About(){
  return (
    <section className="card about">
      <img src={om} alt="Om Dongare" className="profile-pic" />
      <div>
        <h2 className="glow">About Me</h2>
        <p>Hi, I’m <strong>Om Dongare</strong>, a passionate web developer and tech enthusiast. 
        I love building clean, modern web experiences and exploring cybersecurity and futuristic interfaces.</p>
      </div>
    </section>
  )
}
