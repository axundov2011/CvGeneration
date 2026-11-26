import { Navigate, Route, Routes } from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'
import Home from './components/Home'
import Layout from './components/Layout'
import Menu from './components/Menu'
import ProductDetail from './components/ProductDetail'
import './DynamikRouterCards.css'

const DynamikRouterCards = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />}>
        <Route index element={<Navigate to="story" replace />} />
        <Route path="story" element={<About.Story />} />
        <Route path="team" element={<About.Team />} />
      </Route>
      <Route path="contact" element={<Contact />} />
      <Route path="menu" element={<Menu />} />
      <Route path="menu/:id" element={<ProductDetail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
)

export default DynamikRouterCards
