import "@/assets/css/pages/landing-page.css";
import Hero from "@/pages/Landing/Sections/Hero";
import Gallery from "@/pages/Landing/Sections/Gallery";
import About from "@/pages/Landing/Sections/About";
import Vehicles from "@/pages/Landing/Sections/Vehicles";
import Services from "@/pages/Landing/Sections/Services";
import Company from "@/pages/Landing/Sections/Company";
import Pricing from "@/pages/Landing/Sections/Pricing";
import Footer from "@/pages/Landing/Sections/Footer";

function Main() {

  return (
    <>
        <div className="flex flex-col items-center gap-56">
            
            <Hero />
            <Gallery />
            <About />
            <Vehicles />
            <Services />
            <Company />
            <Pricing />
            <Footer />
        </div>
    </>
  );
}

export default Main;
