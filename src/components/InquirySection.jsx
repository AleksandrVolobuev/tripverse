import { MessageCircle } from "lucide-react";
import travelImg from '../assets/image5.webp'

export default function InquiryCTA() {

    const whatsappNumber = "918368744279";

    const handleWhatsApp = () => {
        const text = "Hi, I'm interested in planning a trip. Please share details.";
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
    };


    return (
        <section id="contact" className="py-16 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4">

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-white p-6 md:p-10 rounded-3xl">

                    {/* Left: Text + Buttons */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1C398E] mb-3">
                            Ready for Your Next Trip?
                        </h2>
                        <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                            Fill out our quick inquiry form and our travel experts will contact you within 12 hours.
                            Prefer writing? Send us your itinerary details or specific questions.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">


                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-600 transition-all duration-200 hover:scale-105 active:scale-95"
                            >
                                <MessageCircle size={20} />
                                WhatsApp Us
                            </button>
                        </div>
                    </div>

                    {/* Right: Image + Tip Card */}
                    <div className="relative">
                        <div className="bg-[#C5D5C5] rounded-3xl overflow-hidden shadow-lg">
                            <img
                                src={travelImg}
                                loading="lazy"
                                alt="Travel Group"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-6 -right-2 md:-right-6 bg-[#A0522D] text-white p-5 rounded-2xl shadow-xl max-w-">
                            <p className="text-xs font-bold uppercase tracking-wider mb-2 opacity-90">
                                PASSPORT TIP
                            </p>
                            <p className="text-sm leading-relaxed italic">
                                "The world is a book, and those who do not travel read only one page."
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}