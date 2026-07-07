import { useState } from "react";
import { PlaneTakeoff, X, Phone, Plane, FileText, Palmtree, CreditCard, Headset, MessageCircle } from "lucide-react";
import HandleWhatsapp from "./HandleWhatsapp";

const WhatsAppFloat = () => {
    const [isOpen, setIsOpen] = useState(false);

  

    const departments = [
        {
            id: 1,
            name: "Flight Booking",
            number: "918368744279",
            message: "Hi, I want flight booking details",
            icon: <Plane size={18} />,
            color: "hover:bg-blue-50"
        },
        {
            id: 2,
            name: "Visa Services",
            number: "918368744279",
            message: "I want visa assistance",
            icon: <FileText size={18} />,
            color: "hover:bg-orange-50"
        },
        {
            id: 3,
            name: "Tour Packages",
            number: "918368744279",
            message: "Send me tour packages",
            icon: <Palmtree size={18} />,
            color: "hover:bg-green-50"
        },
        {
            id: 4,
            name: "Finance",
            number: "918368744279",
            message: "I need finance assistance for my trip",
            icon: <CreditCard size={18} />,
            color: "hover:bg-purple-50"
        },
        {
            id: 5,
            name: "Customer Support",
            number: "918368744279",
            message: "Hello TripVerse  Travel, I want to book a trip",
            icon: <Headset size={18} />,
            color: "hover:bg-gray-50"
        }
    ];

    return (
        <div onClick={(e) => e.stopPropagation()} className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">

            {/* Popup */}
            {isOpen && (
                <div className="w-80 bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">

                    {/* Header */}
                    <div className="p-4 border-b  border-gray-100 flex items-center gap-3 bg-gradient-to-r from-[#1C398E] to-[#2D4BA0]">
                        <PlaneTakeoff className="text-white" size={28} />

                        <div>
                            <p className="font-semibold text-white">TripVerse Assist</p>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                <p className="text-xs text-green-200">Online</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsOpen(false)}
                            className="ml-auto text-white/80 hover:text-white"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-4">
                        <p className="text-gray-700 text-sm mb-4">
                            Hi! Looking for the best travel deals today? Select a department to chat:
                        </p>

                        {/* Departments */}
                        <div className="flex flex-col gap-2">
                            {departments.map((dept) => (
                                <HandleWhatsapp
                                    key={dept.id}
                                    classStyle={`w-full flex items-center text-white hover:text-[#1C398E] gap-3 text-gray-700 font-medium py-3 px-3 rounded-lg border border-gray-200 transition-all ${dept.color} hover:border-green-300`}
                                    text={
                                        <div className="flex items-center justify-between w-full">
                                            <div className="flex items-center gap-3">
                                                <span className="text-green-600">{dept.icon}</span>
                                                <span className="text-sm">{dept.name}</span>
                                            </div>
                                            <Phone size={16} className="text-green-600" />
                                        </div>
                                    }
                                    whatsNumber={dept.number}
                                    whatsappText={dept.message}
                                />
                            ))}
                        </div>

                        {/* Fixed typo here */}
                        <p className="text-gray-400 text-center mt-3 text-xs">
                            Powered by WhatsApp
                        </p>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(prev => !prev);
                }}
                className="w-14 cursor-pointer h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
                aria-label="Chat on WhatsApp"
            >
                {isOpen ? (
                    <X className="w-7 h-7 text-white" />
                ) : (
                    <MessageCircle className="w-7 h-7 text-white" />
                )}
            </button>
        </div>
    );
};

export default WhatsAppFloat;