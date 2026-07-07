
import image1 from '../assets/image1.webp';
import image2 from '../assets/image2.webp';
import image3 from '../assets/image3.webp';
import image4 from '../assets/image4.webp';
import image5 from '../assets/image5.webp';


import { useState } from "react";
import { MessageCircle, MessageSquare, Plane, X } from 'lucide-react';
import Banner from '../components/Banner';
import HandleWhatsapp from '../components/HandleWhatsapp';

const blogs = [
    {
        title: "Best Budget International Trips 2026",
        desc: "Explore affordable international destinations without breaking your budget.",
        content:
            "Discover top budget-friendly international destinations like Thailand, Vietnam, and Dubai. Learn how to save money on flights, hotels, and local travel.",
        img: image1
    },
    {
        title: "Visa Guide for Europe",
        desc: "Step-by-step process to apply for Schengen visa easily.",
        content:
            "Get complete guidance on Schengen visa application including documents, fees, and interview tips for a smooth approval process.",
        img: image2

    },
    {
        title: "Top Honeymoon Destinations",
        desc: "Romantic places around the world for your dream honeymoon.",
        content:
            "Explore Maldives, Bali, Switzerland, and more. Find perfect romantic getaways with luxury and privacy.",
        img: image3
    },
    {
        title: "Travel Tips for First-Time Travelers",
        desc: "Essential tips to make your first trip smooth and stress-free.",
        content:
            "Learn how to pack smart, manage budget, avoid scams, and plan your trip like a pro.",
        img: image4

    },
    {
        title: "Cheap Flight Booking Hacks",
        desc: "Smart ways to save money on domestic and international flights.",
        content:
            "Find the best flight deals by booking in advance, comparing multiple airlines, and choosing flexible travel dates. Use fare alerts and off-peak timings to save more on your journey.",
        img: image5
    },
];

export default function BlogSection() {
    const [selectedBlog, setSelectedBlog] = useState(null);

    return (
        <section className="py-16 bg-gray-50">
            <Banner
                tag="Travel Insights"
                head="Travel Blogs & Tips"
                desc="Explore helpful travel guides, destination ideas, and smart tips to make your journeys easier, affordable, and more enjoyable."
            />
            <div className="max-w-6xl py-20 mx-auto px-4">


                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    {blogs.map((blog, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
                        >
                            <img
                                src={blog.img}
                                loading="lazy"
                                alt="blog"
                                className="w-full h-48 object-cover"
                            />

                            <div className="p-4">
                                <h3 className="font-semibold text-lg mb-2">
                                    {blog.title}
                                </h3>

                                <p className="text-gray-500 text-sm mb-3">
                                    {blog.desc}
                                </p>

                                <button
                                    onClick={() => setSelectedBlog(blog)}
                                    className="text-blue-600 font-medium hover:underline"
                                >
                                    Read More →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modal */}
                {selectedBlog && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                        <div className="bg-white rounded-xl max-w-lg w-full p-6 relative animate-fadeIn">

                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedBlog(null)}
                                className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
                            >
                                <X size={20} />
                            </button>

                            {/* Content */}
                            <h3 className="text-2xl font-bold mb-4">
                                {selectedBlog.title}
                            </h3>

                            <p className="text-gray-600 mb-6">
                                {selectedBlog.content}
                            </p>

                            {/* CTA Buttons */}
                            <div className="flex gap-4">



                                <HandleWhatsapp
                                    classStyle="flex text-white items-center gap-2  px-6 py-2.5 rounded-lg  transition"

                                    icon={<Plane size={20} />}
                                    text="Book Now"
                                    whatsNumber="918368744279"
                                    whatsappText={`Hi, I want to know about ${selectedBlog.title}`}
                                />


                                {/* WhatsApp */}






                            </div>

                        </div>
                    </div>
                )}

            </div>
        </section>
    );
}