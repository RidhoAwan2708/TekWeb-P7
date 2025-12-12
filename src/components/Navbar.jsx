import React from "react";
import logo from '../assets/logo.png';

export default function Navbar() {
  return (
    <nav className="w-full py-5 px-8 flex items-center justify-between shadow-sm bg-white fixed top-0 z-50">
      <div className="flex items-center gap-2">
        <img src={logo} alt="logo" className="w-6" />
        <h1 className="text-lg font-semibold">ruang ekspresi</h1>
      </div>

      <ul className="flex gap-8 text-sm">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <li className="hover:text-blue-600 cursor-pointer">About</li>
        <li className="hover:text-blue-600 cursor-pointer">Program</li>
        <li className="hover:text-blue-600 cursor-pointer">Project</li>
        <li className="hover:text-blue-600 cursor-pointer">Testimonials</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}
