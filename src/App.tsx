import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Auth from '@/pages/Auth'
import Community from '@/pages/Community'
import Dashboard from '@/pages/Dashboard'
import Home from '@/pages/Home'
import Learn from '@/pages/Learn'
import Practice from '@/pages/Practice'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/community" element={<Community />} />
      </Routes>
    </BrowserRouter>
  )
}
