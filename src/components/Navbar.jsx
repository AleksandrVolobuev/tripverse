import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import HandleWhatsapp from "./HandleWhatsapp";
import { useLocation } from "react-router-dom";
import Logo from "./Logo";

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const ticking = useRef(false);


    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Packages", path: "/packages" },
        { name: "Contact", path: "/contact" },
        { name: "Career", path: "/career" },
        { name: "Payment", path: "/payment" },
        { name: "Gallery", path: "/gallery" },
        { name: "Blog", path: "/blog" },
    ];

    // Scroll lock jab sidebar open ho
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    // Sticky navbar scroll detection - optimized
    useEffect(() => {
        const handleScroll = () => {
            if (!ticking.current) {
                window.requestAnimationFrame(() => {
                    setIsScrolled(window.scrollY > 20);
                    ticking.current = false;
                });
                ticking.current = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ease-out bg-white shadow-sm py-3`}
        >
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

                {/* Logo */}
                <Logo isScrolled={isScrolled} />
                {/* Desktop Menu */}
                <ul className="hidden lg:flex space-x-8 text-gray-600 font-medium">
                    {navLinks.map((link, index) => {
                        const isActive = location.pathname === link.path;

                        return (
                            <li
                                key={index}
                                onClick={() => navigate(link.path)}
                                className="relative cursor-pointer group"
                            >
                                <span
                                    className={`transition-colors duration-300 ${isActive ? "text-[#F0B100]" : "hover:text-[#1C398E]"
                                        }`}
                                >
                                    {link.name}
                                </span>

                                {/* Underline */}
                                <span
                                    className={`absolute left-0 -bottom-1 h-[2px] bg-[#F0B100] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                                        }`}
                                ></span>
                            </li>
                        );
                    })}
                </ul>

                {/* Desktop Button */}
                <div className="hidden lg:block">
                    <HandleWhatsapp
                        classStyle="text-white px-5 py-2 rounded-lg  transition-all duration-200 inline-block hover:scale-105 active:scale-95"
                        text="Book Now →"
                        whatsappText="I want to book the trip 😀"
                        whatsNumber="918368744279"
                    />


                </div>

                {/* Mobile Menu Button */}
                <div className="lg:hidden">
                    <button onClick={() => setIsOpen(true)} className="p-2">
                        <Menu />
                    </button>
                </div>
            </div>

            {/* Mobile Sidebar + Overlay */}
            <div
                className={`fixed inset-0 bg-black/60 transition-opacity duration-300 lg:hidden z-40 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onClick={() => setIsOpen(false)}
            ></div>
            <div
                className={`fixed top-0 right-0 h-full w-72 bg-white z-[60]  shadow-xl transform transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between p-4 border-b">
                    <div className="text-lg font-semibold text-gray-800">
                        Menu
                    </div>
                    <button onClick={() => setIsOpen(false)} className="p-2">
                        <X />
                    </button>
                </div>

                <div className="p-4">
                    <ul className="flex flex-col space-y-5 text-gray-700 font-medium">
                        {navLinks.map((link, index) => {
                            const isActive = location.pathname === link.path;

                            return (
                                <li
                                    key={index}
                                    onClick={() => {
                                        navigate(link.path);
                                        setIsOpen(false);
                                    }}
                                    className={`cursor-pointer transition ${isActive
                                        ? "text-[#F0B100] font-semibold"
                                        : "hover:text-[#F0B100]"
                                        }`}
                                >
                                    {link.name}

                                    {/* Underline */}
                                    <span
                                        className={`block h-[2px] bg-[#F0B100] transition-all duration-300 ${isActive ? "w-10 mt-1" : "w-0"
                                            }`}
                                    ></span>
                                </li>
                            );
                        })}
                    </ul>



                    <HandleWhatsapp
                        classStyle="bg-[#1C398E] text-white px-5 py-3 rounded-lg hover:bg-orange-600 transition w-full text-center block mt-6"
                        text="Book Now"
                        whatsappText="Hello TripVerse, I want to book a trip 😀"
                        whatsNumber="918368744279"
                        onClick={() => setIsOpen(false)} 
                    />
                </div>
            </div>
        </nav>
    );
}