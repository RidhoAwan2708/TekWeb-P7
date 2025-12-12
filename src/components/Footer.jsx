// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-[#0F1A2A] text-white py-16 px-10">
      <div className="grid md:grid-cols-3 gap-10">
        
        <div>
          <img src="/logo-footer.png" className="w-20 mb-3" />
          <p className="text-sm text-gray-300">
            Wadah kreatif dan kompetitif untuk mahasiswa yang ingin mengembangkan potensi melalui ideation,
            creation, collaboration, dan guidance.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Home</li>
            <li>About</li>
            <li>Program</li>
            <li>Projects</li>
            <li>Testimonials</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Programs</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Career Talks</li>
            <li>Extra Classes</li>
            <li>Project Work</li>
            <li>Mentoring</li>
          </ul>
        </div>

      </div>

      <p className="text-center text-xs text-gray-500 mt-10">
        © 2025 Ruang Ekspresi | All Rights Reserved
      </p>
    </footer>
  );
}
