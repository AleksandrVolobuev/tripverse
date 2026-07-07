
import image4 from '../assets/image4.webp'
import image5 from '../assets/image5.webp'
import image2 from '../assets/image2.webp'
import HandleWhatsapp from './HandleWhatsapp';
import Heading from './Heading';

export default function FeaturedTours() {

    return (
        <section className="py-16 px-6 2xl:px-36 bg-gray-50">

            <Heading
                head="Featured International Tours"
                subHead="Explore our top international travel packages."
            />

            {/* TOP FEATURED (Europe) */}
            <div className="grid md:grid-cols-2 gap-6 mb-10">

                {/* Image */}
                <div className="rounded-2xl overflow-hidden">
                    <img
                        src={image2}
                        alt="Europe Tour"
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                        loading="lazy"
                    />
                </div>

                {/* Content */}
                <div className="bg-[#1C398E] text-white rounded-2xl p-8 flex flex-col justify-between">
                    <div>
                        <h3 className="text-2xl font-semibold mb-3">
                            Europe Special (20 Days)
                        </h3>
                        <p className="text-sm opacity-90">
                            Multi-country premium experience
                        </p>
                    </div>

                    <HandleWhatsapp
                        classStyle="mt-6 cursor-pointer bg-yellow-500 text-black px-5 py-2 rounded-lg text-sm font-medium hover:bg-yellow-400 transition"
                        text="Book Now →"
                        whatsappText="Hi, I have a query regarding your travel services."
                        whatsNumber="918368744279"
                    />

                </div>
            </div>

            {/* BOTTOM CARDS */}
            <div className="grid md:grid-cols-2 gap-6">

                {/* Asia Combo */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition">
                    <img
                        src={image4}
                        loading="lazy"
                        alt="Asia Tour"
                        className="w-full h-56 object-cover"
                        loading="lazy"
                    />
                    <div className="p-5">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            Asia Combo Tours
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">
                            Thailand + Vietnam + Bali + Singapore + Malaysia
                        </p>

                        <button className="text-[#1C398E] text-sm font-medium hover:underline">
                            View Details →
                        </button>
                    </div>
                </div>

                {/* Australia & Japan */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition">
                    <img
                        src={image5}
                        loading="lazy"
                        alt="Australia Japan Tour"
                        className="w-full h-56 object-cover"
                    />
                    <div className="p-5">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            Australia & Japan Tours
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">
                            Exclusive premium travel experiences
                        </p>

                        <button className="text-[#1C398E] text-sm font-medium hover:underline">
                            View Details →
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}