import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo-at-taqwa-removebg.png";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="z-50">
      {/* mobile */}
      <div className="lg:hidden fixed w-full bg-white z-50 ">
        <div className="flex items-center justify-between w-full px-20 py-2">
          <NavLink to="/">
          <img className=" w-14 shrink-0 object-contain" src={logo} />
          </NavLink>
          <button
            onClick={() => setIsOpen(!isOpen)} className="text-2xl items-center justify-center"
          >
            {isOpen ? "" : "☰"}
          </button>
        </div>
        {isOpen && (
          <div className="flex lg:hidden flex-col fixed top-0 right-0 h-screen w-64 
           text-gray-200 bg-gradient-to-b from-green-600 to-green-900 p-5">
            <button onClick={() => setIsOpen(!isOpen)} className="text-2xl flex justify-end pr-5 pb-3 ">
              ✕
            </button>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/profile">Profile</NavLink>
            <NavLink to="/galery">Galery</NavLink>
            <NavLink to="/berita">Berita</NavLink>
            <NavLink to="/daftarkajian">Daftar Kajian</NavLink>
            <NavLink to="/donasi">Donasi</NavLink>
          </div>
        )}
      </div>
      <div
        className="hidden lg:flex z-50 top-3 fixed px-8 py-2.5 w-fit left-1/2 -translate-x-1/2 rounded-4xl opacity-85 
      bg-gradient-to-r from-green-600 to-green-900"
      >
        {/* gambar Logo */}
        <NavLink to="/">
          <img className="flex items-center w-12" src={logo} alt="Logo" />
        </NavLink>
        {/* div navbar */}
        <div className="flex ml-6 space-x-6 list-none text-xl mt-1.5 ">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-amber-400"
                  : "text-gray-100 hover:text-amber-400"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                isActive
                  ? "text-amber-400"
                  : "text-gray-100 hover:text-amber-400"
              }
            >
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/galery"
              className={({ isActive }) =>
                isActive
                  ? "text-amber-400"
                  : "text-gray-100 hover:text-amber-400"
              }
            >
              Galeri
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/berita"
              className={({ isActive }) =>
                isActive
                  ? "text-amber-400"
                  : "text-gray-100 hover:text-amber-400"
              }
            >
              Berita
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/daftarkajian"
              className={({ isActive }) =>
                isActive
                  ? "text-amber-400"
                  : "text-gray-100 hover:text-amber-400"
              }
            >
              Daftar Kajian
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/donasi"
              className={({ isActive }) =>
                isActive
                  ? "text-amber-400"
                  : "text-gray-100 hover:text-amber-400"
              }
            >
              Donasi
            </NavLink>
          </li>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
