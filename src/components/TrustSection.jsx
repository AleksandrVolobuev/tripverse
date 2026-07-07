import { BadgeCheck, Globe, Users, Award, Building2 } from "lucide-react";
import Heading from "./Heading";

export default function TrustSection() {
    const trustItems = [
        {
            icon: <BadgeCheck className="w-7 h-7 text-blue-600" />,
            title: "MSME Registered",
            bg: "bg-blue-50",
            border: "hover:border-blue-200"
        },
        {
            icon: <Award className="w-7 h-7 text-amber-600" />,
            title: "ISO Certified",
            bg: "bg-amber-50",
            border: "hover:border-amber-200"
        },
        {
            icon: <Globe className="w-7 h-7 text-indigo-600" />,
            title: "IATA Approved",
            bg: "bg-indigo-50",
            border: "hover:border-indigo-200"
        },
        {
            icon: <Building2 className="w-7 h-7 text-orange-600" />,
            title: "100+ Global Partners",
            bg: "bg-orange-50",
            border: "hover:border-orange-200"
        },
        {
            icon: <Users className="w-7 h-7 text-emerald-600" />,
            title: "20+ Experienced Staff",
            bg: "bg-emerald-50",
            border: "hover:border-emerald-200"
        },
    ];

    return (
        <section className="py-16 px-6 bg-gradient-to-b from-white to-blue-50/30 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
                <div className="absolute top-10 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                <div className="absolute bottom-10 right-10 w-72 h-72 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 relative">

                {/* Heading */}
                <Heading

                    head="Trusted by Travelers Worldwide"
                    subHead="Certified & Reliable Travel Partner"
                />


                {/* Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
                    {trustItems.map((item, index) => (
                        <div
                            key={index}
                            className={`group relative bg-white ${item.border} border-2
                                 border-gray-100 rounded-2xl p-6 text-center 
                                 transition-all duration-300 hover:shadow-md  cursor-pointer`}
                        >
                            {/* Icon with solid color bg - FIXED */}
                            <div className={`relative w-16 h-16 mx-auto mb-4 ${item.bg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                {item.icon}
                            </div>

                            <h3 className="text-base font-bold text-gray-900">
                                {item.title}
                            </h3>

                            {/* Gold accent line on hover */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 group-hover:w-12 transition-all duration-300 rounded-full"></div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}