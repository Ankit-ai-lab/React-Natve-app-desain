import { Routes, Route } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Otp from './pages/Otp'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'

export default function App() {
  return (
    <main className="app">
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/home" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </main>
  )
}
