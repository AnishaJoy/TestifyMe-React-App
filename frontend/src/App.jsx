import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import LiveUpdate from './pages/LiveUpdate'
import Symptoms from './pages/Symptoms'
import Result from './pages/Result'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/live-update" element={<LiveUpdate />} />
        <Route path="/symptoms" element={<Symptoms />} />
        <Route path="/result" element={<Result />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
