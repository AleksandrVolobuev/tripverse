import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Home from "./Pages/Home";
import PaymentPage from "./Pages/PaymentPage";
import Footer from "./components/Footer";
import AboutUs from "./Pages/About";
import Services from "./Pages/Services";
import ContactSection from "./Pages/Contact";
import CareersSection from "./Pages/Career";
import BlogSection from "./Pages/Blog";
import PackageListing from "./Pages/PackagesListing";
import PackageDetailPage from "./Pages/PackageDetails";
import Terms from "./Pages/Terms";
import Privacy from "./Pages/Privacy";
import Refund from "./Pages/Refund";
import Disclaimer from "./Pages/Disclaimer";
import ImageGallery from "./Pages/ImageGallery";

// ScrollToTop component
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<ContactSection />} />
                <Route path="/career" element={<CareersSection />} />
                <Route path="/payment" element={<PaymentPage />} />
                <Route path="/blog" element={<BlogSection />} />
                <Route path="/packages" element={<PackageListing />} />
                <Route path="/packages/:id" element={<PackageDetailPage />} /> 
                <Route path="/gallery" element={<ImageGallery />} />


                {/* Legal and Policy Pages - TripVerse travel */}

                <Route path="/terms-and-conditions" element={<Terms />} />
                <Route path="/privacy-policy" element={<Privacy />} />
                <Route path="/refund-cancellation-policy" element={<Refund />} />

                <Route path="/disclaimer" element={<Disclaimer />} />

               





            </Routes>
            <Footer />
            <WhatsAppFloat />
        </BrowserRouter>
    );
}

export default App;