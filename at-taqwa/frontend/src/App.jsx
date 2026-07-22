import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Profile  from './pages/Profile'
import Galery from "./pages/Galery"
import Berita from "./pages/Berita"
import DaftarKajian from "./pages/DaftarKajian"
import Footer from './components/Footer'

function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/profile"
          element={<Profile />}
        />
        <Route
          path="/galery"
          element={<Galery />}
        />
        <Route
          path="/berita"
          element={<Berita />}
        />
        <Route
          path="/daftarkajian"
          element={<DaftarKajian />}
        />
      </Routes>
    <Footer />
    </BrowserRouter>
  );
}

export default App