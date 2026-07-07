import { Plane, Globe, FileText, Train, Hotel, CheckCircle, ArrowRight, Phone } from "lucide-react";

import Banner from "../components/Banner";
import HandleWhatsapp from "../components/HandleWhatsapp";
import { services } from "../data/services";



export default function Services() {
    return (
        <div className="bg-white">
            <Banner
                tag="Complete Travel Solutions"
                head="Our Services"
                desc="“We provide complete travel solutions for a smooth and hassle-free journey, from flights to visas — we handle everything for you.”"
            />
            {/* Services Detail Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6 space-y-20">
                    {services.map((service, index) => {
                        const Icon = service.icon; // ✅ FIX (important)

                        return (
                            <div
                                key={service.id}
                                id={service.id}
                className="grid lg:grid-cols-2 gap-12 items-center"
            >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                        <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-40`}></div>
                    </div>

                    {/* Floating icon */}
                    <div className="absolute -bottom-6 left-6 w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center group-hover:scale-110 transition">
                        <div className="text-blue-600">
                            <Icon size={32} /> {/* ✅ FIX */}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className={`inline-flex items-center gap-2 ${service.bg} text-gray-700 px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
                        Service {index + 1}
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                        {service.title}
                    </h2>

                    <p className="text-amber-600 font-semibold mb-4">
                        {service.tagline}
                    </p>

                    <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                        {service.desc}
                    </p>

                    <HandleWhatsapp
                        classStyle={`inline-flex items-center gap-2 bg-gradient-to-r ${service.color} hover:shadow-lg hover:scale-105 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300`}
                        icon={<ArrowRight className="w-5 h-5" />}
                        text="Enquire Now"
                        whatsNumber="918368744279"
                        whatsappText={`Hi, I want details about ${service.title}`}
                    />
                </div>
            </div>
        );
    })}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        Need Help Choosing?
                    </h3>
                    <p className=" text-lg mb-8">
                        Our travel experts are here to guide you. Call us for free consultation.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all">
                            <Phone className="w-5 h-5" />
                            Call 91 8368744279
                        </button>
                        <button className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold transition-all">
                            WhatsApp Us
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}