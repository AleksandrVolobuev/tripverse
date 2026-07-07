import img1 from '../assets/image7.webp'

import img2 from "../assets/image1.webp";
import img3 from "../assets/image2.webp";
import img4 from "../assets/image3.webp";
import img5 from "../assets/image4.webp";
import Heading from './Heading';

export default function PopularDestination() {
    return (
        <div className="w-full bg-gray-100">

            {/* HEADER */}

            <div className="max-w-7xl mx-auto px-6 pt-10">
                <Heading
                    head="Popular Destinations"
                    subHead="Explore the most loved destinations around the world, handpicked for unforgettable journeys."
                />
            </div>

            {/* GRID */}
            <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* LEFT BIG CARD */}
                <div className="md:col-span-2 md:row-span-2 h-[500px] relative rounded-2xl overflow-hidden group">
                    <img
                        src={img1}
                        loading="lazy"
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

                    <div className="absolute bottom-5 left-5 text-white">
                        <p className="text-xs tracking-widest text-yellow-400">
                            CONTINENTAL
                        </p>
                        <h3 className="text-2xl font-semibold">Europe</h3>
                    </div>
                </div>

                {/* RIGHT SIDE GRID (IMPORTANT FIX) */}
                <div className="grid grid-cols-2 gap-6">
                    {places.map((place, index) => (
                        <div
                            key={index}
                            className="relative h-[240px] rounded-2xl overflow-hidden group"
                        >
                            <img
                                src={place.img}
                                loading="lazy"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-black/40"></div>

                            <div className="absolute bottom-3 left-3 text-white font-medium">
                                {place.name}
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {/* STATS SECTION */}
            <div className="bg-[#1e2b5c] text-white py-10">
                <div className="max-w-7xl mx-auto px-6  grid grid-cols-2 md:grid-cols-5 text-center gap-6">

                    {stats.map((item, index) => (
                        <div key={index}>
                            <h3 className="text-3xl font-bold text-yellow-400">
                                {item.value}
                            </h3>
                            <p className="text-sm text-gray-300 mt-2 tracking-wide">
                                {item.label}
                            </p>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
}

const places = [
    {
        name: "Australia",
        img: img2
    },
    {
        name: "Japan",
        img: img3
    },
    {
        name: "Thailand / Bali",
        img: img4
    },
    {
        name: "Singapore",
        img: img5
    },
];

const stats = [
    { value: "8+", label: "YEARS EXPERIENCE" },
    { value: "100+", label: "GLOBAL PARTNERS" },
    { value: "20+", label: "EXPERT TEAM" },
    { value: "24x7", label: "CUSTOMER SUPPORT" },
    { value: "100%", label: "PRICE GUARANTEE" },
];