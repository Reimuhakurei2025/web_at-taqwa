import { NavLink } from "react-router-dom";
function Navbar() {
  return (
    <div className="relative">
      <nav className="w-fit z-30 fixed top-3 left-1/2 -translate-x-1/2 rounded-4xl opacity-85 bg-gradient-to-r from-green-600 to-green-900">
        <div className="flex w-max px-20 py-2">
          {/* div gambar */}
          <div className="flex items-center w-12">
            <a href="../../index.html">
              <img src="./src/assets/logo-at-taqwa-removebg.png" alt="Logo" />
            </a>
          </div>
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
                Galery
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
                to="/live"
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
    </div>
  );
}
export default Navbar;
