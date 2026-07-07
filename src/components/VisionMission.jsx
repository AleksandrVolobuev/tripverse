import { Target, Globe } from "lucide-react";

const VisionMission = () => {
    return (
        <section className="bg-gray-100 py-16 px-6   lg:px-20">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center">

                {/* LEFT CONTENT */}
                <div>
                    <h2 className="text-3xl lg:text-4xl font-semibold text-[#1C398E]">
                        🎯 Vision & Mission
                    </h2>

                    <p className="mt-6 text-gray-700 text-lg max-w-md leading-relaxed">
                        Our vision and mission guide us in delivering trusted,
                        customer-focused, and seamless travel experiences worldwide.
                    </p>

                    <div className="w-20 h-1 bg-yellow-500 mt-6 rounded"></div>
                </div>

                {/* RIGHT CARDS */}
                <div className="flex flex-col md:flex-row gap-6  lg:justify-end items-start">

                    {/* Vision Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-[260px] min-h-[260px] flex flex-col">
                        <Target className="text-yellow-500 mb-4" size={28} />

                        <h3 className="font-semibold text-lg text-gray-800 mb-2">
                            Vision
                        </h3>

                        <p className="text-gray-500 text-sm leading-relaxed">
                            To become one of the most trusted and customer-friendly travel companies globally.
                        </p>
                    </div>

                    {/* Mission Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-[260px] min-h-[260px] flex flex-col md:mt-10">
                        <Globe className="text-yellow-500 mb-4" size={28} />

                        <h3 className="font-semibold text-lg text-gray-800 mb-2">
                            Mission
                        </h3>

                        <ul className="text-gray-500 text-sm space-y-1 leading-relaxed">
                            <li>• Deliver affordable and premium travel experiences</li>
                            <li>• Provide seamless booking & visa services</li>
                            <li>• Build long-term relationships with customers</li>
                            <li>• Expand globally with multiple branches</li>
                        </ul>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default VisionMission;