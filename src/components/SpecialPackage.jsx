import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import img1 from "../assets/image7.webp";
import img2 from "../assets/image1.webp";
import img3 from "../assets/image2.webp";
import img4 from "../assets/image6.webp";
import img5 from "../assets/image4.webp";
import Heading from "./Heading";

export default function SpecialPackage() {
    const scrollRef = useRef();

    const scroll = (direction) => {
        const container = scrollRef.current;
        const scrollAmount = 300;

        if (direction === "left") {
            container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        } else {
            container.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    return (
        <section className="bg-[#F3F4F5] py-10 md:px-2 pt-16  lg:px-1">
            <div className="max-w-7xl px-6 mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <Heading
                        head="Special Package Highlight"
                        subHead="Signature journeys crafted for specific needs."
                    />
                    {/* Arrows */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => scroll("left")}
                            className="w-9 h-9 flex items-center justify-center rounded-full border hover:bg-white"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        <button
                            onClick={() => scroll("right")}
                            className="w-9 h-9 flex items-center justify-center rounded-full border hover:bg-white"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                {/* Scroll Cards */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto scrollbar-hide"
                >
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            className="min-w-[260px] bg-white rounded-2xl p-3 shadow-sm hover:shadow-md transition"
                        >
                            <div className="overflow-hidden rounded-xl">
                                <img
                                    src={card.img}
                                    loading="lazy"
                                    className="w-full h-[160px] object-cover transition duration-500 hover:scale-105"
                                />
                            </div>

                            <h3 className="mt-3 font-semibold text-gray-800">
                                {card.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                {card.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Progress Bar */}
                <div className="mt-6 h-2 bg-gray-300 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-gray-500 rounded-full"></div>
                </div>

            </div>
        </section>
    );
}

const cards = [
    {
        title: "Honeymoon",
        desc: "Romantic escapes in secluded paradises.",
        img: img1,
    },
    {
        title: "Group Tours",
        desc: "Shared adventures and lasting bonds.",
        img: img2,
    },
    {
        title: "Solo Female",
        desc: "Safe, empowering and curated for HER.",
        img: img3,
    },
    {
        title: "Customized",
        desc: "Your journey, designed your way.",
        img: img4,
    },
    {
        title: "Customized",
        desc: "Your journey, designed your way.",
        img: img5,
    },
    {
        title: "Customized",
        desc: "Your journey, designed your way.",
        img: img1,
    },
    {
        title: "Customized",
        desc: "Your journey, designed your way.",
        img: img2,
    },
    {
        title: "Customized",
        desc: "Your journey, designed your way.",
        img: img3,
    },
];