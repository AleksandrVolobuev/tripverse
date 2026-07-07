import { MapPin, Phone, Mail, MessageSquare, Clock, Globe, Building2, Send } from "lucide-react";
import Banner from "../components/Banner";
import HandleWhatsapp from "../components/HandleWhatsapp";
import { contactPersons, emails, location } from "../data/contact";
import InquiryCTA from "../components/InquirySection";

export default function ContactSection() {



    return (
        <div className="bg-white">
            {/* Hero Banner - Services page jaisa */}


            <Banner
                tag="Get In Touch"
                head="Contact Us"
                desc="Have questions? Our team is here to help you plan your perfect journey"
            />

            {/* Main Contact Section */}
            <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative">
                <div className="max-w-7xl mx-auto px-6">

                    {/* 3 Cards Grid - Improved */}
                    <div className="grid lg:grid-cols-3 gap-8">

                        {/* Card 1: Visit Our Office */}
                        <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent transition-all duration-500 hover:shadow-2xl">
                            {/* Header with gradient */}
                            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                                <div className="relative">
                                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                                        <MapPin className="text-blue-600" size={28} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        Visit Our Office
                                    </h3>
                                    <p className="text-blue-100 text-sm">
                                        Drop by for a coffee & travel planning
                                    </p>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-start gap-3 mb-5">
                                    <Building2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                    <p className="text-gray-600 leading-relaxed">
                                        Delhi 110043 
                                    </p>
                                </div>

                                {/* Map */}
                                <div className="rounded-2xl overflow-hidden h-48 border-2 border-gray-100 group-hover:border-blue-200 transition-colors">
                                    <iframe
                                        src={location.map}
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Expert Direct Lines */}
                        <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent transition-all duration-500 hover:shadow-2xl">
                            {/* Header */}
                            <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                                <div className="relative">
                                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                                        <Phone className="text-amber-600" size={28} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        Expert Direct Lines
                                    </h3>
                                    <p className="text-amber-100 text-sm">
                                        Speak directly with our specialists
                                    </p>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="space-y-4">
                                    {contactPersons.map((person, idx) => (
                                        <div key={idx} className="group/item">
                                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                                {person.role}
                                            </p>
                                            <a
                                                href={`tel:${person.phone}`}
                                                className={`flex items-center justify-between p-3 ${person.bg} rounded-xl hover:shadow-md transition-all`}
                                            >
                                                <span className="font-bold text-gray-900">{person.phone}</span>
                                                <div className={`w-8 h-8 bg-gradient-to-br ${person.color} rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform`}>
                                                    <Phone className="w-4 h-4 text-white" />
                                                </div>
                                            </a>
                                        </div>
                                    ))}

                                    {/* 24x7 Support - Highlighted */}
                                    <div className="pt-3 border-t border-gray-100">
                                        <p className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-2 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            24X7 SUPPORT
                                        </p>
                                        <a
                                            href="tel:918368744279"
                                            className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl hover:shadow-lg transition-all group/support"

                                        >
                                            <span className="font-bold text-white text-lg">918368744279</span>
                                            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center group-hover/support:scale-110 transition-transform">
                                                <Phone className="w-5 h-5 text-[#F0B100]" />

                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 3: Digital Inquiry */}
                        <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent transition-all duration-500 hover:shadow-2xl">
                            {/* Header */}
                            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                                <div className="relative">
                                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                                        <Mail className="text-emerald-600" size={28} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        Digital Inquiry
                                    </h3>
                                    <p className="text-emerald-100 text-sm">
                                        Email us or chat instantly
                                    </p>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="space-y-5 mb-6">
                                    {emails.map((item, index) => (
                                        <div
                                            key={index}
                                            className={`p-4 rounded-xl transition-colors ${item.bg} ${item.hoverBg}`}
                                        >
                                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                                {item.label}
                                            </p>

                                            <a
                                                href={`mailto:${item.email}`}
                                                className={`text-gray-900 font-bold transition-colors flex items-center gap-2 ${item.textHover}`}
                                            >
                                                {item.icon === "mail" ? (
                                                    <Mail className="w-4 h-4" />
                                                ) : (
                                                    <Send className="w-4 h-4" />
                                                )}
                                                {item.email}
                                            </a>
                                        </div>
                                    ))}
                                </div>

                                {/* WhatsApp Card */}
                                <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                                    <div className="relative">
                                        <p className="text-xs font-bold text-green-100 uppercase tracking-wider mb-2">
                                            QUICK RESPONSE
                                        </p>
                                        <p className="text-white font-bold text-xl mb-4">
                                            Chat on WhatsApp
                                        </p>

                                        <HandleWhatsapp
                                            classStyle="w-full cursor-pointer bg-white hover:bg-gray-100 text-green-600 py-3.5 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:scale-105"
                                            icon={<MessageSquare size={20} />}
                                            text="Open WhatsApp"
                                            whatsNumber="918368744279"
                                        />

                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            <InquiryCTA />
        </div>
    );
}