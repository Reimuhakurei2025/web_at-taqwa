function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-900 to-green-700 text-white">
        <div className=" mx-auto max-w-7xl px-1 py-5 grid md:grid-cols-[2fr_0.5fr_1fr_1fr] gap-3" >
            {/* Informasi */}
            <div>
            <h2 className="text-xl font-bold">Masjid At-Taqwa</h2>

            <p className="flex text-justify mt-3 text-sm">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptate iusto sint placeat vitae sapiente esse aut tempora veniam voluptatem perferendis maiores nisi explicabo ut, temporibus odio ullam, dolores ea. Quaerat, maiores autem! Commodi unde alias nisi quae laborum doloremque accusantium explicabo est! Quam autem nisi possimus odit tempora sunt porro.</p>
            </div>

            {/* Navigasi */}
            <div className="flex mx-10 flex-col">
            <h3 className="font-bold">Menu</h3>

            <ul className="mt-3 space-y-1">
                <li>Beranda</li>
                <li>Tentang</li>
                <li>Kegiatan</li>
                <li>Donasi</li>
            </ul>
            </div>

            {/* kontak */}
            <div>
                <h3 className="font-bold mb-3">Kontak</h3>
                <p className="text-sm">Email: info@masjidattaqwa.com</p>
                <p className="text-sm">Telepon: (021) 12345678</p>
            </div>

            {/* Map */}
            <div>
            <h3 className="font-bold mb-3">Lokasi</h3>
            <iframe
                className="rounded-lg"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.24885300036!2d106.71608779678951!3d-6.361829999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69e58b1d834af9%3A0xa51bd02ea611679a!2sMasjid%20At-Taqwa%20Vila%20Pamulang!5e0!3m2!1sid!2sid!4v1784638414263!5m2!1sid!2sid"
                width="300"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
            ></iframe>
            </div>
        </div>
        <div className=" text-center text-xs py-2 border-t border-green-700 " >
        © 2026 Masjid At-Taqwa
        </div>
    </footer>
  );
}
export default Footer