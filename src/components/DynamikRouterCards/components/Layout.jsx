import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Menu', to: '/menu' },
]

const Layout = () => (
  <div className="router-store">
    <header className="store-header">
      <NavLink className="store-brand" to="/" aria-label="Pixel Store home">
        <span className="store-brand-icon" aria-hidden="true">🖥️</span>
        <span>PIXEL<span className="brand-accent">STORE</span></span>
      </NavLink>
      <nav className="store-nav" aria-label="Main navigation">
        {navItems.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `store-nav-link${isActive ? ' active' : ''}`}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
    <main className="store-main">
      <Outlet />
    </main>
    <footer className="store-footer">
      <p>Find your next favorite at <strong>Pixel Store</strong>.</p>
      <span>Made for curious shoppers</span>
    </footer>
  </div>
)

export default Layout
