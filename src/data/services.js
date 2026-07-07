import img1 from '../assets/image1.webp';
import img2 from '../assets/image2.webp';
import img4 from '../assets/image4.webp';
import img5 from '../assets/image5.webp';

import { Plane, Globe, FileText, Train, Hotel } from "lucide-react";

export const services = [
    {
        id: "flights",
        icon: Plane,
        title: "Flight Booking",
        tagline: "Fly Smart with the Best Airfare Deals",
        desc: "Domestic & International flights at best prices with real-time availability.",
        image: img1,
        color: "from-blue-500 to-blue-600",
        bg: "bg-blue-50"
    },
    {
        id: "packages",
        icon: Globe,
        title: "Holiday Packages",
        tagline: "Memorable Trips, Perfectly Planned for You",
        desc: "Domestic & International customized tours.",
        image: img2,
        color: "from-amber-500 to-yellow-600",
        bg: "bg-amber-50"
    },
    {
        id: "visa",
        icon: FileText,
        title: "Visa Services",
        tagline: "Quick & Trusted Visa Assistance",
        desc: "Fast and reliable visa processing.",
        image: img1,
        color: "from-emerald-500 to-green-600",
        bg: "bg-emerald-50"
    },
    {
        id: "train",
        icon: Train,
        title: "Train & Bus Booking",
        tagline: "Easy & Affordable Travel Across India",
        desc: "Affordable and easy booking options.",
        image: img4,
        color: "from-indigo-500 to-purple-600",
        bg: "bg-indigo-50"
    },
    {
        id: "hotel",
        icon: Hotel,
        title: "Hotel Booking",
        tagline: "Comfortable Stays at Best Prices",
        desc: "Budget to luxury stays worldwide.",
        image: img5,
        color: "from-orange-500 to-orange-600",
        bg: "bg-orange-50"
    },
];