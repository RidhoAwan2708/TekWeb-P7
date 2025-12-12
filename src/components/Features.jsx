// src/components/Features.jsx
const features = [
  { title: "Career Talks", color: "bg-yellow-100" },
  { title: "Extra Classes", color: "bg-green-100" },
  { title: "Project Work", color: "bg-blue-100" },
  { title: "Mentoring", color: "bg-pink-100" },
];

export default function Features() {
  return (
    <section className="py-20 px-6">
      <div className="grid md:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <div key={i} className={`${f.color} p-6 rounded-xl shadow`}>
            <h3 className="font-semibold">{f.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
