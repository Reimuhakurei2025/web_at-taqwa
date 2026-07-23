function JadwalShalat() {
  const prayers = [
    {
      name: "Subuh",
      time: "04:35",
    },
    {
      name: "Dzuhur",
      time: "12:05",
    },
    {
      name: "Ashar",
      time: "15:25",
    },
    {
      name: "Maghrib",
      time: "18:02",
    },
    {
      name: "Isya",
      time: "19:15",
    },
  ];

  return (
    <section className="py-1 justify-center">
      <div className="">
        <h2 className="text-2xl font-bold text-center mb-8">
          Jadwal Sholat Hari Ini
        </h2>

        <div className=" grid grid-cols-2 md:grid-cols-5 w-85 gap-3 items-center">
          {prayers.map((prayer) => (
            <div key={prayer.name} className=" bg-white shadow-md rounded-xl py-5 text-center ">
              <h3 className="text-xs  font-semibold">{prayer.name}</h3>
              <p className="text-xs font-bold mt-2">{prayer.time}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default JadwalShalat