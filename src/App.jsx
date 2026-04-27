// src/App.jsx
import Navbar from "./components/Navbar";
import HeroSection from "./pages/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import PricingSection from "./components/PricingSection";
import Testimonials from "./components/Testimonials";
import ClosingCTA from "./components/ClosingCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <Testimonials />
      <ClosingCTA />
      <Footer />
    </div>
  );
}