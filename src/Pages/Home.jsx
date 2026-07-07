
import Hero from "../components/Hero";
import FeaturedTours from "../components/FeaturedTours";

import TourCategories from "../components/TourCategories";

import WhatsAppFloat from "../components/WhatsAppFloat";

import PopularDestination from "../components/PopularDestination";
import SpecialPackage from "../components/SpecialPackage";
import TrustSection from "../components/TrustSection";
import ReviewsSection from "../components/Review";

const Home = () => {
    return (
        <>

            {/* Navbar fixed hai to ye padding zaroori hai */}

            <Hero />
            <main className="pt-10 md:pt-24">
                <PopularDestination />
                <SpecialPackage />
                <TourCategories />
                <FeaturedTours />
                <ReviewsSection />
                <TrustSection />
            </main>
            <WhatsAppFloat />

        </>
    )
}

export default Home