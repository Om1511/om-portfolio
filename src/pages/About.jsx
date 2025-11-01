import React from 'react'

export default function About(){
  // Try to preserve original content from assets/original_portfolio where possible.
  return (
    <section className="card about-grid">
      <div className="about-left">
        <img src="/assets/profile.jpg" alt="Om Dongare" className="profile"/>
      </div>
      <div className="about-right">
        <h2>About Me</h2>
        <p><strong>Om Dongare</strong> — Full-stack Developer. </p>

        <h3>Bio (sample)</h3>
        <p>I build web applications using React, and I enjoy crafting clean UI with performant code.</p>

        <h3>Contact</h3>
        <p>Email: <a href="mailto:om@example.com">om@example.com</a></p>
      </div>
    </section>
  )
}
