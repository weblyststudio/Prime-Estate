import { SearchProvider } from "@/context/SearchContext";

// Layout chrome
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import PortfolioFab from "@/components/layout/PortfolioFab";
import SmoothScroll from "@/components/layout/SmoothScroll";

// Page sections (top → bottom)
import Hero from "@/components/sections/hero/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Listings from "@/components/sections/listings/Listings";
import Societies from "@/components/sections/Societies";
import Tools from "@/components/sections/tools/Tools";
import SellWithUs from "@/components/sections/SellWithUs";
import Consultants from "@/components/sections/Consultants";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <SearchProvider>
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Listings />
        <Societies />
        <Tools />
        <SellWithUs />
        <Consultants />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
      <PortfolioFab />
    </SearchProvider>
  );
}
