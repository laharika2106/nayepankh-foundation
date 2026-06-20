import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Mission from "./components/Mission";
import Programs from "./components/Programs";
import Impact from "./components/Impact";
import Volunteer from "./components/Volunteer";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Testimonials from "./components/Testimonials";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Mission />
      <Programs />
      <Impact />
      <Testimonials />
      <Volunteer />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;