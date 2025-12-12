import React from "react";
import fr from '../assets/fttt.png';

const items = [
  {
    name: "Budi Santoso",
    major: "Mahasiswa Sistem Informasi",
    text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal baru dari teman-teman.",
    image: fr,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6">
      <div className="grid md:grid-cols-3 gap-6">
        {Array(6)
          .fill(items[0])
          .map((d, i) => (
            <div key={i} className="bg-white shadow rounded-xl p-6">
              <div className="flex items-center gap-3">
                <img src={d.image} className="w-12 h-12 rounded-full" />
                <div>
                  <h3 className="font-semibold">{d.name}</h3>
                  <p className="text-xs text-gray-500">{d.major}</p>
                </div>
              </div>

              <p className="text-sm text-gray-700 mt-4">{d.text}</p>
            </div>
          ))}
      </div>
    </section>
  );
}
