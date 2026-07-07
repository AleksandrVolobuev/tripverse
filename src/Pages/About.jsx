import { BadgeCheck, Plane, ShieldCheck } from 'lucide-react';
import luggage1 from '../assets/image3.webp'
import TeamSection from '../components/TeamSection';
import VisionMission from '../components/VisionMission';
import FutureExpansion from '../components/FutureExpansion';
import Banner from '../components/Banner';

const AboutUs = () => {
    return (
        <>
            <Banner
                tag="About Us"
                head="Who We Are"
                desc="A trusted travel partner dedicated to making every journey smooth, exciting, and memorable."
            />
            <section className="py-20 px-6 lg:px-20 bg-gray-50">

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">


                    {/* LEFT */}

                    <div>
                        {/* Tag */}
                        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm mb-6 shadow-sm">
                            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
                            8+ Years Experience
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-blue-900">
                            About <span className="text-yellow-500">TripVerse Travel</span>
                        </h1>

                        {/* Paragraphs */}
                        <p className="text-gray-600 mt-6 max-w-lg leading-relaxed">
                            TripVerse Travel is a trusted and fast-growing travel company based in Kolkata, delivering world-class travel experiences for over 8 years.
                        </p>

                        <p className="text-gray-600 mt-4 max-w-lg leading-relaxed">
                            Founded by Sujata Mandal, the company has built a strong reputation in the travel industry with experience working alongside leading platforms like MakeMyTrip.
                        </p>

                        <p className="text-gray-600 mt-4 max-w-lg leading-relaxed">
                            With a team of 20+ professionals and 100+ global partners, we specialize in domestic & international travel, visa services, customized tours, and group travel experiences.
                        </p>

                        <p className='text-gray-600 mt-4 max-w-lg leading-relaxed'>We are proud to be : </p>

                        {/* TRUST BADGES */}
                        <div className="flex flex-wrap gap-4 mt-3">

                            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-md border hover:shadow-lg transition">
                                <BadgeCheck className="w-4 h-4 text-green-500" />
                                <span className="text-sm font-medium text-gray-700">MSME Registered</span>
                            </div>

                            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-md border hover:shadow-lg transition">
                                <Plane className="w-4 h-4 text-blue-500" />
                                <span className="text-sm font-medium text-gray-700">IATA Licensed</span>
                            </div>

                            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-md border hover:shadow-lg transition">
                                <ShieldCheck className="w-4 h-4 text-yellow-500" />
                                <span className="text-sm font-medium text-gray-700">ISO Certified</span>
                            </div>

                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="flex justify-center lg:justify-end w-full">
                        <div className="relative w-full  max-w-[520px] h-[520px]">

                            <div className="relative w-full h-full rounded-[30px] overflow-hidden shadow-xl">
                                <img
                                    src={luggage1}
                                    alt="travel"
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-yellow-300/30"></div>
                            </div>

                            {/* FLOATING CARD */}
                            <div className="absolute -bottom-10 -left-8 z-30 bg-white p-4 rounded-xl shadow-xl max-w-[220px] border-l-4 border-yellow-400 rotate-[-4deg]">
                                <p className="text-sm text-gray-600 italic">
                                    "Our journeys are designed for those who seek the extraordinary are designed for those who seek the extraordinary..."
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

            </section>
            <TeamSection />
            <VisionMission />
            <FutureExpansion />
        </>
    );
};

export default AboutUs;