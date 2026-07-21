export default function JadwalShalat() {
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
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">
          Jadwal Sholat Hari Ini
        </h2>

        <div
          className="
          grid
          grid-cols-2
          md:grid-cols-5
          gap-4
        "
        >
          {prayers.map((prayer) => (
            <div
              key={prayer.name}
              className="
                bg-white
                shadow-md
                rounded-xl
                p-5
                text-center
              "
            >
              <h3 className="text-lg font-semibold">{prayer.name}</h3>

              <p className="text-2xl font-bold mt-2">{prayer.time}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}