// src/components/Schedule.jsx
export default function Schedule() {
  return (
    <section className="py-20 px-6">
      <h2 className="text-center text-xl font-semibold">
        Jadwal & <span className="text-blue-600">Program Kegiatan</span>
      </h2>

      <p className="text-center text-gray-600 text-sm mt-2">
        Program terstruktur untuk mengoptimalkan skill setiap Sabtu
      </p>

      <div className="bg-white shadow-lg rounded-xl mt-10 p-8 max-w-4xl mx-auto">
        <h3 className="text-center font-semibold text-blue-600">Setiap Sabtu</h3>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-blue-50 p-6 rounded-xl">
            <h4 className="font-semibold">Sesi Pagi</h4>
            <p className="text-sm mt-1">09.00 - 12.00 WIB</p>
            <p className="text-xs text-gray-600 mt-2">
              Workshop, Career Talks, dan Extra Classes intensif
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-xl">
            <h4 className="font-semibold">Sesi Sore</h4>
            <p className="text-sm mt-1">16.00 - 19.00 WIB</p>
            <p className="text-xs text-gray-600 mt-2">
              Project Work, Mentoring, dan Collaboration Session
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
