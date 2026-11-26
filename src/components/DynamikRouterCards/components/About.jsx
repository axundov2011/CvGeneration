import { Link, Outlet } from 'react-router-dom'

const Story = () => (
  <div className="about-copy">
    <p className="eyebrow">Our story</p>
    <h1>Good finds, good feelings.</h1>
    <p>
      Pixel Store is a little corner for discovering products worth getting excited
      about. We bring together playful picks and everyday essentials, all in one place.
    </p>
  </div>
)

const Team = () => (
  <div className="about-copy">
    <p className="eyebrow">The people behind the picks</p>
    <h1>A small team with big curiosity.</h1>
    <p>
      We love finding useful, lovely things and making them easy to explore. Every
      product is an invitation to discover something new.
    </p>
  </div>
)

const About = () => (
  <section className="content-page about-page">
    <div className="section-heading">
      <p className="eyebrow">Get to know us</p>
      <h1>About Pixel Store</h1>
      <div className="about-tabs" aria-label="About pages">
        <Link to="/about/story">Our story</Link>
        <Link to="/about/team">Our team</Link>
      </div>
    </div>
    <div className="about-panel"><Outlet /></div>
  </section>
)

About.Story = Story
About.Team = Team

export default About
