import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Products from "./components/Products";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import AnnouncementBar from "./components/AnnouncementBar";

export default function App() {
	return (
		<AuthProvider>
			<CartProvider>
				<div className="min-h-screen bg-background text-text-primary font-jakarta">
					<AnnouncementBar />
					<Navbar />
					<main>
						<Hero />
						<Marquee />
						<Products />
						<Features />
						<Gallery />
						<About />
						<Stats />
						<Testimonials />
						<Newsletter />
					</main>
					<Footer />
				</div>
			</CartProvider>
		</AuthProvider>
	);
}
