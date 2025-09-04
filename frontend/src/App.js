import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './components/pages/Auth/Login'
import Register from './components/pages/Auth/Register'
import Home from './components/pages/Home'
import Container from './components/layouts/Container'
import Message from './components/layouts/Message'

import { UserProvider } from './context/UserContext'

import Navbar from './components/layouts/Navbar'
import Footer from './components/layouts/Footer'
function App() {
  return (
    <Router>
      <UserProvider>
      <Navbar/>
        <Message/>
      <Container>
        <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
      </Routes>
      </Container>
      <Footer/>
      </UserProvider>
    </Router>
  )
}

export default App
