import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Pillars from "./components/Pillars";
import Schedule from "./components/Schedule";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Pilar Section */}
      <Pillars />

      {/* Jadwal Section */}
      <Schedule />

      {/* Fitur Section */}
      <Features />

      {/* Testimonial Section */}
      <Testimonials />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
