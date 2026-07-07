import { Building, FileText, Plane } from 'lucide-react';
import img1 from '../assets/image2.webp';
import img2 from '../assets/image1.webp';
import Heading from './Heading';

const team = [
    {
        name: "Sujata Mandal",
        role: "Founder & Director",
        img: img1
    },
    {
        name: "Abhishek Waliya",
        role: "CEO",
        img: img2
    },
];

const TeamSection = () => {
    return (
        <section className="py-16 px-6 lg:px-20">
            <div className="max-w-7xl mx-auto">

                {/* Heading */}


                <div className="mb-12">
                    <Heading
                        head="Our Leadership"
                        subHead="Meet the leadership team behind TripVerse Travel."
                    />

                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-2 gap-8">
                    {team.map((item, i) => (
                        <div
                            key={i}
                            className="relative rounded-3xl overflow-hidden h-[420px] group"
                        >
                            {/* Image */}
                            <img
                                src={item.img}
                                alt={item.name}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/30 to-transparent"></div>

                            {/* Text */}
                            <div className="absolute bottom-6 left-6 right-6 text-white">
                                <p className="text-xs text-yellow-400 tracking-widest">
                                    {item.role}
                                </p>

                                <h3 className="text-xl font-semibold mt-1">
                                    {item.name}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TeamSection;