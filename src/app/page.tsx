import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import AnnouncementBar from "@/components/AnnouncementBar";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <main className="bg-[#0F0F12] min-h-screen overflow-x-hidden">
      <Loader />
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <Marquee />
      <Stats />
      <Products />
      <Features />
      <Testimonials />
      <About />
      <Gallery />
      <Newsletter />
      <Footer />
    </main>
  );
}