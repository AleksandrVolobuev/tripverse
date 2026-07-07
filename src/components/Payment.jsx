import { CreditCard, Smartphone, Building2, Lock } from "lucide-react";

import { useNavigate } from "react-router-dom";
export default function PaymentSection() {
    const navigate = useNavigate();

    return (
        <section id="payments" className="py-16 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto px-4">

                {/* Modern CTA Card - Collapsed State */}
                <div className="bg-gradient-to-br from-[#1C398E] via-[#2A4BA0] to-[#1C398E] rounded-3xl shadow-xl overflow-hidden">
                    <div className="relative px-6 py-10 md:px-12 md:py-12">

                        {/* Decorative circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl"></div>

                        <div className="relative z-10">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">

                                {/* Left: Text + Icons */}
                                <div className="flex-1">
                                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                                        <Lock className="w-4 h-4 text-green-400" />
                                        <span className="text-xs font-semibold text-white uppercase tracking-wider">
                                            100% Secure
                                        </span>
                                    </div>

                                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                                        Easy Payment Options
                                    </h2>
                                    <p className="text-blue-100 mb-6 max-w-xl">
                                        Pay securely via UPI or Bank Transfer. Get instant confirmation on WhatsApp.
                                    </p>

                                    {/* Payment Method Icons */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                                            <Smartphone className="w-5 h-5 text-white" />
                                            <span className="text-sm font-medium text-white">UPI</span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                                            <Building2 className="w-5 h-5 text-white" />
                                            <span className="text-sm font-medium text-white">Bank</span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                                            <CreditCard className="w-5 h-5 text-white" />
                                            <span className="text-sm font-medium text-white">Cards</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Button */}
                                <div className="flex-shrink-0">
                                    <button
                                        onClick={() => navigate("/payment")}
                                        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
                                    >
                                        View Payment Options
                                    </button>
                                </div>
                        </div>
                    </div>
                    </div>
                </div>


            </div>
        </section>
    );
}