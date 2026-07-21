export default function Navbar() {
  return (
    <nav className="flex bg-gradient-to-r from-green-50 to-green-200 h-20 items-center">
      
      <div className="flex justify-start">
        {/* div gambar */}
        <div className="flex items-center w-13 mx-6">
            <a href="#home">
              <img src="./src/assets/logo-at-taqwa-removebg.png" alt="Logo" />
            </a>
        </div>
        {/* div navbar kiri */}
        <div className="flex ml-6 space-x-6 list-none text-xl mt-1.5 text-gray-600">
          <li>
            <a href="#home" className="text-gray-900 hover:text-blue-700">
              Home
            </a>
          </li>
          <li>
            <a href="#profile" className="text-gray-900 hover:text-blue-700">
              Profile
            </a>
          </li>
          <li>
            <a href="#news" className="text-gray-900 hover:text-blue-700">
              Galery
            </a>
          </li>
          <li>
            <a href="#news" className="text-gray-900 hover:text-blue-700">
              Berita
            </a>
          </li>
          <li>
            <a href="#news" className="text-gray-900 hover:text-blue-700">
              Live Kajian
            </a>
          </li>
          <li>
            <a href="#events" className="text-gray-900 hover:text-blue-700">
              Daftar Kajian
            </a>
          </li>
        </div>
      </div>
    </nav>
  );
}
