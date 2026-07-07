import { Camera, Info, MessageCircle, Copy, ShieldCheck, Landmark, QrCode, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import HandleWhatsapp from "../components/HandleWhatsapp";


export default function PaymentPage() {
    const [copiedField, setCopiedField] = useState("");

    const upiId = "demo@upi";
    const accountName = "TripVerse Travel";
    const accountNo = "1234567890";
    const ifscCode = "ABCD0123456";
    const bankName = "HDFC Bank";

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, []);


    const handleCopy = async (text, field) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedField(field);
            setTimeout(() => setCopiedField(""), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };


    return (
        <section className="py-16 bg-[#F9FAFB]">
            <Banner
                tag="Secure Payments"
                head="Easy & Safe Payment Options"
                desc="Pay securely using trusted methods like UPI or bank transfer. Get instant confirmation support from our team after payment."
            />
            <div className="max-w-7xl py-20 mx-auto px-4">

                {/* 3 Column Grid */}
                <div className="grid lg:grid-cols-3 gap-6 mb-8">

                    {/* Instructions Card */}
                    <div className="bg-white hover:shadow-md transition p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h3 className="text-lg font-semibold text-gray-900 mb-6">
                            Instructions
                        </h3>

                        <div className="space-y-5">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm">
                                    1
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">Scan QR Code</p>
                                    <p className="text-gray-500 text-sm mt-1">
                                        Open your preferred UPI app and scan the code provided.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-semibold text-sm">
                                    2
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">Complete Payment</p>
                                    <p className="text-gray-500 text-sm mt-1">
                                        Enter the total amount and authorize with your secure PIN.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm">
                                    3
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">Share Payment Screenshot on WhatsApp</p>
                                    <p className="text-gray-500 text-sm mt-1">
                                        Take a screenshot and share it on WhatsApp.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Encrypted Badge */}
                        <div className="mt-6 p-4 bg-green-50 border-green-200 rounded-xl">
                            <div className="flex items-start gap-3">
                                <ShieldCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs font-bold text-green-900 uppercase tracking-wide">
                                        End-to-End Encrypted
                                    </p>
                                    <p className="text-xs text-green-700 mt-1">
                                        Secure & trusted payment methods.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* UPI QR Code Card */}
                    <div className="bg-white p-6 hover:shadow-md transition rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-900">
                                UPI QR Code
                            </h3>
                            <QrCode className="w-5 h-5 text-blue-600" />
                        </div>

                        <div className="bg-gray-50 p-6 rounded-xl mb-4">
                            <p className="text-red-400 text-sm text-center">
                                QR Code (Coming Soon)
                            </p>
                            <img
                                src=""
                                alt="UPI QR Code"
                                loading="lazy"
                                className="w-full max-w-xs mx-auto"
                            />
                        </div>

                        <div className="text-center">
                            <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">
                                UPI ID
                            </p>
                            <button
                                onClick={() => handleCopy(upiId, "upi")}
                                className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700 transition"
                            >
                                {upiId}
                                {copiedField === "upi" ? (
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                ) : (
                                    <Copy className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Bank Transfer Card */}
                    <div className="bg-white hover:shadow-md transition p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Bank Transfer
                            </h3>
                            <Landmark className="w-5 h-5 text-blue-600" />
                        </div>

                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                                    Account Name
                                </p>
                                <p className="font-semibold text-gray-900">{accountName}</p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                                    Account Number
                                </p>
                                <button
                                    onClick={() => handleCopy(accountNo, "acc")}
                                    className="flex items-center justify-between w-full group"
                                >
                                    <span className="font-semibold text-gray-900">{accountNo}</span>
                                    {copiedField === "acc" ? (
                                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                                    ) : (
                                        <Copy className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition" />
                                    )}
                                </button>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                                    IFSC Code
                                </p>
                                <button
                                    onClick={() => handleCopy(ifscCode, "ifsc")}
                                    className="flex items-center justify-between w-full group"
                                >
                                    <span className="font-semibold text-gray-900">{ifscCode}</span>
                                    {copiedField === "ifsc" ? (
                                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                                    ) : (
                                        <Copy className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition" />
                                    )}
                                </button>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                                    Bank
                                </p>
                                <p className="font-semibold text-gray-900">{bankName}</p>
                            </div>
                        </div>

                        {/* Info Badge */}
                        <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-xl">
                            <div className="flex items-start gap-2">
                                <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                                <p className="text-xs text-blue-700">
                                    Payment confirmation within 2–4 hours
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Verification Step - Full Width */}
                <div className="bg-white hover:shadow-md transition p-8 rounded-2xl border border-gray-100 shadow-sm text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-4">
                        <Camera className="w-6 h-6 text-green-600" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Verification Step
                    </h3>
                    <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
                        To expedite your processing, please share a screenshot of the successful payment receipt.
                    </p>

                    <HandleWhatsapp
                        classStyle="inline-flex items-center gap-2  text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
                        text="Share on WhatsApp"
                        icon={<MessageCircle size={20} />}
                        whatsNumber="918368744279"
                        whatsappText="I have completed the payment. Sharing screenshot."
                    />



                    <p className="text-xs text-gray-400 mt-4 uppercase tracking-wider">
                        After payment, our team will verify and confirm your booking.
                    </p>
                </div>

            </div>
        </section>
    );
}