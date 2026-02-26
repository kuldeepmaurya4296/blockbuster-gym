import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Packages from "@/components/Packages";
import Trainers from "@/components/Trainers";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const HomePage = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <Hero />
            <About />
            <Stats />
            <Packages />
            <Trainers />
            <Gallery />
            <Testimonials />
            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default HomePage;
