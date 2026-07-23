import JadwalShalat from "../components/JadwalShalat"
function Home() {
  return (
    <main>
      {/* div atas */}
      <div className="relative w-full h-screen z-0">
        <img src="./src/assets/foto-masjid.jpg" className="w-full h-screen" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/45">
          <div className="flex flex-col w-fit h-fit mt-70 px-16 lg:pl-45 ">
            <p className="flex text-taupe-200">Masjid At-Taqwa</p>
            <p className="text-amber-600 max-w-xl text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet
              assumenda itaque deserunt impedit tenetur maiores quaerat aperiam
              earum magni ex, harum quo! Adipisci minus sapiente itaque tempore
              ea cupiditate, sint aspernatur sunt pariatur laudantium quas
              accusantium beatae! Necessitatibus nemo commodi similique quaerat
              molestiae, optio tempora repudiandae et at est quisquam?
            </p>
          </div>
        </div>
      </div>

      {/* div bawah */}
      <div className="w-full px-12 grid md:grid-cols-[2fr_0.5fr] gap-4 justify-center py-3 bg-gray-50 ">
        {/* body kiri */}
        <div className="flex flex-col gap-6 shadow-lg shadow-gray-200 bg-white rounded-sm">
          <div className=" flex flex-col items-center mt-5">
            <h1 className="font-bold font">Masjid At-Taqwa Villa Pamulang</h1>
            <img
              className="w-8/12"
              src="./src/assets/foto-masjid.jpg"
              alt="foto"
            />
            <div className=" max-w-2xl m-5 justify-center text-justify ">
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facere
                quia ipsa repellendus nemo fuga quaerat, provident pariatur
                saepe, ad eligendi accusantium totam ex ducimus eius minus quae
                quo culpa! Obcaecati, doloremque illum. Magnam est magni quas
                nemo in doloribus quo sed, deserunt accusantium aspernatur id,
                animi illo! Similique accusantium sit hic ab explicabo minus,
                incidunt fugit qui, rem veritatis nostrum, aut nulla aspernatur
                sapiente dicta nisi molestiae totam officiis. Nobis explicabo
                id, ratione est non architecto odio placeat aliquam dolorum
                laboriosam unde quia! Eligendi, debitis unde eius minus ipsum
                eum harum porro facilis dignissimos accusamus, veritatis culpa
                consectetur obcaecati ducimus.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <h1 className="font-bold font">Masjid At-Taqwa Villa Pamulang</h1>
              <img
                className="w-8/12"
                src="./src/assets/foto-masjid.jpg"
                alt="foto"
              />
              <div className=" max-w-2xl m-5 justify-center text-justify ">
                <p>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Facere quia ipsa repellendus nemo fuga quaerat, provident
                  pariatur saepe, ad eligendi accusantium totam ex ducimus eius
                  minus quae quo culpa! Obcaecati, doloremque illum. Magnam est
                  magni quas nemo in doloribus quo sed, deserunt accusantium
                  aspernatur id, animi illo! Similique accusantium sit hic ab
                  explicabo minus, incidunt fugit qui, rem veritatis nostrum,
                  aut nulla aspernatur sapiente dicta nisi molestiae totam
                  officiis. Nobis explicabo id, ratione est non architecto odio
                  placeat aliquam dolorum laboriosam unde quia! Eligendi,
                  debitis unde eius minus ipsum eum harum porro facilis
                  dignissimos accusamus, veritatis culpa consectetur obcaecati
                  ducimus.
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <h1 className="font-bold font">Masjid At-Taqwa Villa Pamulang</h1>
              <img
                className="w-8/12"
                src="./src/assets/foto-masjid.jpg"
                alt="foto"
              />
              <div className=" max-w-2xl m-5 justify-center text-justify ">
                <p>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Facere quia ipsa repellendus nemo fuga quaerat, provident
                  pariatur saepe, ad eligendi accusantium totam ex ducimus eius
                  minus quae quo culpa! Obcaecati, doloremque illum. Magnam est
                  magni quas nemo in doloribus quo sed, deserunt accusantium
                  aspernatur id, animi illo! Similique accusantium sit hic ab
                  explicabo minus, incidunt fugit qui, rem veritatis nostrum,
                  aut nulla aspernatur sapiente dicta nisi molestiae totam
                  officiis. Nobis explicabo id, ratione est non architecto odio
                  placeat aliquam dolorum laboriosam unde quia! Eligendi,
                  debitis unde eius minus ipsum eum harum porro facilis
                  dignissimos accusamus, veritatis culpa consectetur obcaecati
                  ducimus.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* sidebar kanan */}
        <div className="sticky top-5 px-3 py-5 w-fit h-fit  shadow-lg shadow-gray-200 bg-white rounded-sm">
          <div className="flex flex-col items-center">
            <JadwalShalat />
          </div>
          <div className="mt-20 rem ml-3 px">
            <h1 className="border-b-1 inline-block">
              Berita Terbaru Seputar Masjid
            </h1>

            <div className="flex flex-col py-3 ">
              <div className="grid md:grid-cols-[100px_1fr] gap-4">
                <img src="./src/assets/foto-masjid.jpg" alt="" />
                <div className="flex flex-col ">
                  <p> Lorem ipsum dolor sit amet. </p>
                  <p className="text-gray-400 text-sm">
                    <i> 12 Juli 2027</i>
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col py-3 ">
              <div className="grid md:grid-cols-[100px_1fr] gap-4">
                <img src="./src/assets/foto-masjid.jpg" alt="" />
                <div className="flex flex-col ">
                  <p> Lorem ipsum dolor sit amet. </p>
                  <p className="text-gray-400 text-sm">
                    <i> 12 Juli 2027</i>
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col py-3 ">
              <div className="grid md:grid-cols-[100px_1fr] gap-4">
                <img src="./src/assets/foto-masjid.jpg" alt="" />
                <div className="flex flex-col ">
                  <p> Lorem ipsum dolor sit amet. </p>
                  <p className="text-gray-400 text-sm">
                    <i> 12 Juli 2027</i>
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col py-3 ">
              <div className="grid md:grid-cols-[100px_1fr] gap-4">
                <img src="./src/assets/foto-masjid.jpg" alt="" />
                <div className="flex flex-col ">
                  <p> Lorem ipsum dolor sit amet. </p>
                  <p className="text-gray-400 text-sm">
                    <i> 12 Juli 2027</i>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
export default Home;
