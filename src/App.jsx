import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CustomFetchParams from './components/CustomFetchParams'
import UserDetail from './components/CustomFetchParams/UserDetail'
import DynamikRouterCards from './components/DynamikRouterCards'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/users" element={<CustomFetchParams />} />
      <Route path="/users/:id" element={<UserDetail />} />
      <Route path="/*" element={<DynamikRouterCards />} />
    </Routes>
  </BrowserRouter>
)

export default App
