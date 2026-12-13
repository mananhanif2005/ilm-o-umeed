import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TopNavbar from './components/layout/TopNavbar'
import Header from './components/layout/Header'
import Home from './pages/Home'
import Footer from './components/layout/Footer'
function App() {
  return (
    <>
      <BrowserRouter>
      <TopNavbar />
        <Header />

        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>
<Footer />
      </BrowserRouter>
    </>
  )
}

export default App