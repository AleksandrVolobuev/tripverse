import { ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { useNavigate } from "react-router-dom";

const Footer = () => {

    const navigate = useNavigate();
    return (
        <footer className="bg-[#1f2f5a] text-gray-300 px-7 py-12">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-10">

                {/* LEFT */}
                <div>
                    <Logo />
                    <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                        Premium concierge services for the modern explorer. Redefining the
                        art of travel through personalized expertise.
                    </p>
                </div>

                {/* EXPLORE */}
                <div>
                    <h3 className="text-[#F0B100] text-sm font-semibold mb-4">
                        EXPLORE
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li
                            onClick={() => navigate("/about")}
                            className="text-white border cursor-pointer border-gray-500 inline-block px-2 py-0.5 rounded"
                        >
                            Our Story
                        </li>
                        <li className="hover:text-white cursor-pointer">
                            Destinations
                        </li>
                        <li onClick={() => navigate("/packages")}
                            className="hover:text-white cursor-pointer">
                            Special Packages
                        </li>
                    </ul>
                </div>

                {/* LEGAL */}
                <div>
                    <h3 className="text-[#F0B100] text-sm font-semibold mb-4">
                        LEGAL & CERTS
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li className="hover:text-white cursor-pointer">
                            <a href="/terms-and-conditions">Terms & Conditions</a>
                        </li>
                        <li className="hover:text-white cursor-pointer">
                            <a href="/privacy-policy">Privacy Policy</a>
                        </li>
                        <li className="hover:text-white cursor-pointer">
                            <a href="/refund-cancellation-policy">Refund and Cancellation Policy</a>
                        </li>


                        <li className="hover:text-white cursor-pointer">
                            <a href="/disclaimer">Disclaimer</a>
                        </li>
                      
                    </ul>
                </div>

                {/* NEWSLETTER */}
                <div>
                    <h3 className="text-[#F0B100] text-sm font-semibold mb-4">
                        NEWSLETTER
                    </h3>

                    <div className="flex items-center bg-[#1C398E] rounded-lg overflow-hidden">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="bg-transparent px-4 py-2 w-full text-sm text-white placeholder-gray-400 outline-none"
                        />
                        <button className="bg-[#F0B100] p-2 flex items-center justify-center">
                            <ArrowRight className="w-4 h-4 text-black" />
                        </button>
                    </div>
                </div>

            </div>

            {/* Divider */}
            <div className="border-t border-gray-600 mt-10 pt-6 text-center text-sm text-gray-400">
              TripVerse  © 2024 Travel. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;