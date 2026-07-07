import { Plane, MessageSquare, PlaneTakeoff, Building2, FileText, Train, Hotel } from "lucide-react";
// import flightImg from "../assets/image7.webp";
import HandleWhatsapp from "./HandleWhatsapp";
import img1 from "../assets/image7.webp";
import img2 from "../assets/image1.webp";
import img3 from "../assets/image2.webp";
import img4 from "../assets/image6.webp";
import img5 from "../assets/image4.webp";
import { useEffect, useState } from "react";

const images = [img1, img2, img3, img4, img5];


export default function HeroSection() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 4000); // 4 sec

        return () => clearInterval(interval);
    }, []);
    return (
        <div className="w-full">

            {/* HERO SECTION */}
            <section className="relative min-h-screen w-full">

                {/* Background Image */}
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt="slide"
                        loading="lazy"
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${index === current
                            ? "opacity-100 brightness-75 contrast-110"
                            : "opacity-0"
                            }`}
                    />
                ))}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {images.map((_, index) => (
                        <div
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`w-3 h-3 rounded-full cursor-pointer transition ${current === index ? "bg-white scale-110" : "bg-white/50"
                                }`}
                        ></div>
                    ))}
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>

                {/* Content */}
                <div className="relative md:mt-4 mt-10n z-10 max-w-7xl mx-auto px-6 min-h-screen flex items-center">
                    <div className="text-white max-w-2xl">

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                            Fly Smart, Travel <br />
                            Smart with TripVerse <br />
                            Travel
                        </h1>

                        <p className="mt-4 text-gray-200 text-lg">
                            Your trusted partner for seamless journeys and unforgettable experiences.
                        </p>

                        {/* Buttons */}
                        <div className="mt-10 flex flex-wrap gap-4">

                            {/* Book Now → WhatsApp */}
                            <HandleWhatsapp
                                classStyle="flex items-center gap-2  text-white px-5 py-3 rounded-lg font-medium  transition"
                                text="Book Now"
                                whatsNumber="918368744279"
                                whatsappText="Hello, I want to book a trip"
                                icon={<PlaneTakeoff size={18} />}
                            />





                            {/* WhatsApp Us */}
                            <HandleWhatsapp
                                classStyle="flex items-center gap-2 border border-white px-5 py-3 bg-transparent rounded-lg  hover:text-black transition"

                                text="WhatsApp Us"
                                whatsNumber="918368744279"
                                whatsappText="Hello, I want to book a trip"
                                icon={<MessageSquare size={18} />}
                            />

                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section className="bg-gray-100 py-12 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
                        >
                            <div className="text-[#1C398E] mb-3">{service.icon}</div>
                            <h3 className="font-semibold text-gray-800">{service.title}</h3>
                            <p className="text-sm text-gray-500 mt-2">
                                {service.desc}
                            </p>
                        </div>
                    ))}

                </div>
            </section>
        </div>
    );
}

const services = [
    {
        icon: <Plane size={24} />,
        title: "Flight Booking",
        desc: "Global connections at competitive rates.",
    },
    {
        icon: <Building2 size={24} />,
        title: "Holiday Packages",
        desc: "Curated escapes for every wanderer.",
    },
    {
        icon: <FileText size={24} />,
        title: "Visa Services",
        desc: "Hassle-free documentation support.",
    },
    {
        icon: <Train size={24} />,
        title: "Train & Bus",
        desc: "Inter-city travel simplified.",
    },
    {
        icon: <Hotel size={24} />,
        title: "Hotel Booking",
        desc: "Luxury stays at insider prices.",
    },
];