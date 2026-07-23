import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css'
import Home from './pages/Home'
import Profile  from './pages/Profile'
import Galery from "./pages/Galery"
import Berita from "./pages/Berita"
import DaftarKajian from "./pages/DaftarKajian"
import Donasi from './pages/Donasi'
import PublicLayout from "./layouts/PublicLayout"
 
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* halaman pake navbar dan footer */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/galery" element={<Galery />} />
          <Route path="/berita" element={<Berita />} />
          <Route path="/daftarkajian" element={<DaftarKajian />} />
        </Route>

        {/* kosongan */}
        <Route path="/donasi" element={<Donasi />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App