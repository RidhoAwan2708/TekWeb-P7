import React from "react";
import ReFTI from '../assets/ReFT1.png';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-8 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          RUANG EKSPRESI : Wadah kreatif & Kompetitif Mahasiswa
        </h1>

        <div className="flex gap-3 mt-8">
          <span className="px-4 py-1 bg-yellow-100 text-sm rounded-full">Ideation</span>
          <span className="px-4 py-1 bg-green-100 text-sm rounded-full">Creation</span>
          <span className="px-4 py-1 bg-blue-100 text-sm rounded-full">Collaboration</span>
          <span className="px-4 py-1 bg-pink-100 text-sm rounded-full">Guidance & Support</span>
        </div>
      </div>

      <div className="flex justify-center">
        <img src={ReFTI} alt="hero" className="rounded-xl" />
      </div>
    </section>
  );
}
