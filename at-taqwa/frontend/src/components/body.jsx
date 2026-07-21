import JadwalShalat from './jadwal-shalat';
export default function Body() {
  return (
    <main>
        {/* div atas */}
        <div className="bg-gray-100 p-2">
            <p className="flex ml-20">Selamat Datang di At-Taqwa</p>
        </div>

        {/* div bawah */}
        <div className="flex gap-4 justify-center py-3 px-20 bg-gray-50 ">

            <div className="flex flex-col items-center gap-6 shadow-lg shadow-gray-200 bg-white rounded-sm">
            <h1 className="font-bold font">Masjid At-Taqwa Villa Pamulang</h1>
            <img
                className="w-8/12"
                src="./src/assets/foto-masjid.jpg"
                alt="foto"
            />
            <div className=" max-w-2xl m-5 justify-center text-justify ">
                <p>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facere quia ipsa repellendus nemo fuga quaerat, provident pariatur saepe, ad eligendi accusantium totam ex ducimus eius minus quae quo culpa! Obcaecati, doloremque illum. Magnam est magni quas nemo in doloribus quo sed, deserunt accusantium aspernatur id, animi illo! Similique accusantium sit hic ab explicabo minus, incidunt fugit qui, rem veritatis nostrum, aut nulla aspernatur sapiente dicta nisi molestiae totam officiis. Nobis explicabo id, ratione est non architecto odio placeat aliquam dolorum laboriosam unde quia! Eligendi, debitis unde eius minus ipsum eum harum porro facilis dignissimos accusamus, veritatis culpa consectetur obcaecati ducimus.
                </p>
            </div>
            </div>

            <div className="flex flex-col items-center gap-6 py-5 max-w-xs shadow-lg shadow-gray-200 bg-white rounded-sm">
            <p>Jadwal Sholat</p>
            <JadwalShalat />
            <p className="border-b-1">Berita Terbaru Seputar Masjid</p>
            
            </div>
            
        </div>
    </main>
  );
}
