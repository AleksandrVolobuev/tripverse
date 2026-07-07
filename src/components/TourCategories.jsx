import { Heart, Users, User, Map, Sparkles } from "lucide-react";
import image4 from '../assets/image7.webp'
import image1 from '../assets/image1.webp'
import image5 from '../assets/image5.webp'
import image2 from '../assets/image2.webp'
import Heading from "./Heading";

export default function TourCategories() {
    return (
        <section className="py-16  px-6 2xl:px-36">

            {/* Heading */}
            <Heading
                head="Special Tour Categories"
                subHead="Explore travel experiences tailored for every type of traveler."
            />

            {/* Bento Grid */}
            <div className="grid gap-6 md:grid-cols-3 auto-rows-[250px]">

                {/* Honeymoon (Big Card) */}
                <div className="relative md:col-span-2 rounded-2xl overflow-hidden group">
                    <img
                        src={image4}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        alt="Honeymoon"
                    />
                    <div className="absolute inset-0 bg-black/50"></div>

                    <div className="absolute bottom-0 p-6 text-white">
                        <div className="flex items-center gap-2 mb-2">
                            <Heart size={20} />
                            <h3 className="text-xl font-semibold">Honeymoon Packages</h3>
                        </div>
                        <p className="text-sm opacity-80">
                            Romantic trips designed for unforgettable memories.
                        </p>
                        <button className="mt-3 underline text-sm">
                            Explore →
                        </button>
                    </div>
                </div>

                {/* Solo Female */}
                <div className="relative rounded-2xl overflow-hidden group">
                    <img
                        src={image2}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        alt="Solo Female"
                    />
                    <div className="absolute inset-0 bg-black/50"></div>

                    <div className="absolute bottom-0 p-4 text-white">
                        <div className="flex items-center gap-2 mb-1">
                            <User size={18} />
                            <h3 className="font-semibold">Solo Female Trips</h3>
                        </div>
                    </div>
                </div>

                {/* Group Tours */}
                <div className="relative rounded-2xl overflow-hidden group">
                    <img
                        src={image5}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        alt="Group"
                    />
                    <div className="absolute inset-0 bg-black/50"></div>

                    <div className="absolute bottom-0 p-4 text-white">
                        <div className="flex items-center gap-2">
                            <Users size={18} />
                            <h3 className="font-semibold">Group Tours</h3>
                        </div>
                    </div>
                </div>

                {/* Male Group */}
                <div className="relative rounded-2xl overflow-hidden group">
                    <img
                        src={image1}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        alt="Male Group"
                    />
                    <div className="absolute inset-0 bg-black/50"></div>

                    <div className="absolute bottom-0 p-4 text-white">
                        <div className="flex items-center gap-2">
                            <Map size={18} />
                            <h3 className="font-semibold">Male Group Trips</h3>
                        </div>
                    </div>
                </div>

                {/* Customized Travel */}
                <div className="bg-blue-900 text-white rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                        <Sparkles size={20} className="mb-3" />
                        <h3 className="text-lg font-semibold mb-2">
                            Customized Travel Plans
                        </h3>
                        <p className="text-sm opacity-80">
                            Personalized itineraries tailored just for you.
                        </p>
                    </div>

                    <button className="mt-4 bg-yellow-500 text-black px-4 py-2 rounded-lg text-sm font-medium">
                        Plan Now
                    </button>
                </div>

            </div>
        </section>
    );
}