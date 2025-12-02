
import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="container">
      <header>
        <h1>Afghan Tour</h1>
        <nav>
          <Link to="/tours">Tours</Link> | <Link to="/profile">Profile</Link>
        </nav>
      </header>
      <section className="hero">
        <h2>Discover Afghanistan’s culture & beauty</h2>
        <p>Explore regions, cuisines, and plan your trip with confidence.</p>
      </section>
      <section className="features">
        <div className="card">Tours</div>
        <div className="card">Safety</div>
        <div className="card">Currency</div>
        <div className="card">Transport</div>
      </section>
    </div>
  )
}
