import { Link } from 'react-router-dom'

const Home = () => (
  <section className="home-hero">
    <div className="hero-copy">
      <p className="eyebrow">A little something for you</p>
      <h1>Make room for<br /><span>what you love.</span></h1>
      <p className="hero-description">
        Explore thoughtful picks, everyday favorites, and a few delightful surprises.
      </p>
      <Link className="primary-button" to="/menu">Order now <span aria-hidden="true">→</span></Link>
    </div>
    <span className="hero-caption">Your next favorite is just around the corner.</span>
  </section>
)

export default Home
