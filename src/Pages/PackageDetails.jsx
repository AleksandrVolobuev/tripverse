import { useParams, useNavigate } from "react-router-dom";
import { packages } from '../data/packages';
import {
    CheckCircle, XCircle, Calendar, MapPin, IndianRupee,
    MessageSquare, Clock, ArrowLeft
} from "lucide-react";
import HandleWhatsapp from "../components/HandleWhatsapp";

export default function PackageDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    // ID se package dhundo
    const packageData = packages.find(p => p.id === parseInt(id));

    // Agar package nahi mila
    if (!packageData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">Package Not Found</h2>
                    <p className="text-gray-600 mb-6">The package you're looking for doesn't exist.</p>
                    <button
                        onClick={() => navigate('/packages')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all"
                    >
                        Back to Packages
                    </button>
                </div>
            </div>
        );
    }


    const handleBookNow = () => {
        alert("Booking form will open here");
    };

    return (
        <div className="bg-white">
            {/* Back Button */}
            <div className="bg-gray-50 py-4">
                <div className="max-w-7xl mx-auto px-6">
                    <button
                        onClick={() => navigate('/packages')}
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Back to Packages
                    </button>
                </div>
            </div>

            {/* HERO - Fixed height */}
            <section className="relative h-[50vh] md:h-[65vh] overflow-hidden">
                <img src={packageData.image}
                    alt={packageData.name}
                    loading="lazy"
                    className="w-full h-full object-cover" />
                    
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
                    <div className="max-w-7xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm mb-4">
                            <MapPin className="w-4 h-4" />
                            {packageData.destination}
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
                            {packageData.name}
                        </h1>
                        <div className="flex flex-col md:flex-row gap-4 text-white/90">
                            <span className="flex items-center gap-2">
                                <Clock className="w-5 h-5" />
                                {packageData.fullDuration || packageData.duration}
                            </span>
                            <span className="flex items-center gap-2">
                                <IndianRupee className="w-5 h-5" />
                                ₹{packageData.price.toLocaleString("en-IN")} / person
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTENT */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-10">
                    {/* LEFT */}
                    <div className="lg:col-span-2 space-y-10">
                        {/* INCLUDES / EXCLUDES */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <CheckCircle className="text-green-600" />
                                    Includes
                                </h3>
                                {/* Fallback: detailedIncludes nahi to includes use karo */}
                                {(packageData.detailedIncludes || packageData.includes || []).map((item, i) => (
                                    <p key={i} className="flex items-center gap-2 text-gray-700 mb-2">
                                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                                        {item}
                                    </p>
                                ))}
                            </div>
                            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <XCircle className="text-red-600" />
                                    Excludes
                                </h3>
                                {(packageData.excludes || []).map((item, i) => (
                                    <p key={i} className="flex items-center gap-2 text-gray-700 mb-2">
                                        <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                                        {item}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* ITINERARY */}
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
                                <Calendar className="text-blue-600" />
                                Day Wise Itinerary
                            </h3>
                            <div className="space-y-6">
                                {(packageData.itinerary || []).map((day, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                                                {day.day}
                                            </div>
                                            {index !== (packageData.itinerary?.length - 1) && (
                                                <div className="w-1 h-full bg-blue-200 my-2"></div>
                                            )}
                                        </div>
                                        <div className="pb-4">
                                            <h4 className="font-bold text-lg text-gray-900">
                                                Day {day.day}: {day.title}
                                            </h4>
                                            <p className="text-gray-600">{day.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT - BOOKING CARD */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 border border-gray-200 rounded-2xl p-6 shadow-lg bg-white">
                            <p className="text-gray-500 text-sm">Starting from</p>
                            <h2 className="text-3xl font-bold mb-4 text-gray-900">
                                ₹{packageData.price.toLocaleString("en-IN")}
                            </h2>
                            <div className="bg-blue-50 p-4 rounded-xl mb-6 space-y-2">
                                <p className="text-sm text-gray-700 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-blue-600" />
                                    {packageData.destination}
                                </p>
                                <p className="text-sm text-gray-700 flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-blue-600" />
                                    {packageData.fullDuration || packageData.duration}
                                </p>
                            </div>
                            <button
                                onClick={handleBookNow}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold mb-3 transition-all"
                            >
                                Book Now
                            </button>



                            <HandleWhatsapp
                                classStyle="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                                icon={<MessageSquare className="w-5 h-5" />}
                                text="WhatsApp"
                                whatsNumber="918368744279"
                                whatsappText={`Hi, I want to book ${packageData.name} package. Please share details.`}
                            />


                            <p className="text-xs text-center mt-4 text-gray-500">
                                Need help? Call{" "}
                                <a href="tel:918368744279" className="text-blue-600 font-semibold hover:underline">
                                    918368744279
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}