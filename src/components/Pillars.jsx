// src/components/Pillars.jsx
const pillars = [
  {
    title: "Ideation",
    desc: "Mengembangkan ide-ide kreatif dan inovatif melalui brainstorming dan workshop.",
    color: "bg-yellow-100",
  },
  {
    title: "Creation",
    desc: "Mewujudkan ide menjadi karya nyata dengan dukungan tools dan teknologi.",
    color: "bg-green-100",
  },
  {
    title: "Collaboration",
    desc: "Bekerja sama dalam tim multidisiplin untuk menciptakan solusi yang komprehensif.",
    color: "bg-blue-100",
  },
  {
    title: "Guidance & Support",
    desc: "Mendapatkan bimbingan mentor dan akses ke berbagai resources pembelajaran.",
    color: "bg-pink-100",
  },
];

export default function Pillars() {
  return (
    <section className="py-20 px-6">
      <h2 className="text-center text-xl font-semibold">
        Empat Pilar <span className="text-blue-600">Ruang Ekspresi</span>
      </h2>

      <div className="grid md:grid-cols-4 gap-6 mt-10">
        {pillars.map((p, i) => (
          <div key={i} className={`${p.color} p-6 rounded-xl shadow`}>
            <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
            <p className="text-sm text-gray-700">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
