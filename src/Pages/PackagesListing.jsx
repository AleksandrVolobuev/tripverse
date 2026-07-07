import { useState } from "react";
import { Plane, Hotel, Utensils, Car, Eye, MessageSquare, Filter, MapPin, Clock, IndianRupee } from "lucide-react";


import { packages } from "../data/packages";
import HandleWhatsapp from "../components/HandleWhatsapp";
import Banner from "../components/Banner";







export default function HolidayPackages() {

    const [filters, setFilters] = useState({
        destination: "All",
        budget: "All",
        duration: "All",
        type: "All"
    });


    // Filter logic
    const filteredPackages = packages.filter(pkg => {

        // Destination
        if (filters.destination !== "All") {
            if (pkg.country !== filters.destination) return false;
        }

        // Duration
        if (filters.duration !== "All") {
            const selectedDays = Number(filters.duration);
            if (!isNaN(selectedDays) && pkg.days !== selectedDays) {
                return false;
            }
        }

        // Type
        if (filters.type !== "All") {
            if (pkg.type !== filters.type) return false;
        }

        // Budget

        // Budget (final correct version)
        if (filters.budget !== "All") {
    const [minStr, maxStr] = filters.budget.split("-");

    const min = Number(minStr);
    const max = Number(maxStr);

    if (isNaN(min) || isNaN(max)) return false;

    return pkg.price >= min && pkg.price <= max;
}

        return true;
    });

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Hero Banner */}

            <Banner
                tag=""
                head="Holiday Packages"
                desc="Curated travel experiences for every kind of traveler"
            />


            {/* Filters */}
            <section className="py-8 bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-2 mb-4 text-gray-700 font-semibold">
                        <Filter className="w-5 h-5" />
                        Filter Packages
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {/* Destination Filter */}
                        <select
                            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1C398E] outline-none"
                            value={filters.destination}
                            onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
                        >
                            <option value="All">All Destinations</option>
                            <option value="India">India</option>
                            <option value="International">International</option>
                        </select>

                        {/* Budget Filter */}
                        <select
                            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1C398E] outline-none"
                            value={filters.budget}
                            onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
                        >
                            <option value="All">All Budgets</option>
                            <option value="10000-20000">₹10k - ₹20k</option>
                            <option value="20000-50000">₹20k - ₹50k</option>
                            <option value="50000-200000">₹50k - ₹2L</option>
                            <option value="200000-999999999">₹2L+</option>
                        </select>

                        {/* Duration Filter */}
                        <select
                            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1C398E] outline-none"
                            value={filters.duration}
                            onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
                        >
                            <option value="All">All Durations</option>
                            <option value="5">5 Days</option>
                            <option value="6">6 Days</option>
                            <option value="7">7 Days</option>
                            <option value="10">10 Days</option>
                        </select>

                        {/* Type Filter */}
                        <select
                            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1C398E] outline-none"
                            value={filters.type}
                            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                        >
                            <option value="All">All Types</option>
                            <option value="Solo Group">Solo Group</option>
                            <option value="Family & Couple">Family & Couple</option>
                        </select>
                    </div>
                </div>
            </section>

            {/* Package Cards */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-6">
                    <p className="text-gray-600 mb-6">
                        Showing {filteredPackages.length} packages
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPackages.map((pkg) => (
                            <div key={pkg.id} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent transition-all duration-500 hover:shadow-2xl">
                                {/* Image */}
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={pkg.image || "/fallback.jpg"}
                                        alt={pkg.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
                                        <span className="text-sm font-bold text-[#1C398E]">{pkg.duration}</span>
                                    </div>
                                    <div className="absolute top-4 right-4 bg-[#F0B100] text-white px-3 py-1 rounded-full text-xs font-bold">
                                        {pkg.type}
                                    </div>
                                </div>

                                {/* Content */}
                                {/* Content */}
                                <div className="p-6">

                                    {/* Title */}
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                                        {pkg.name}
                                    </h3>

                                    {/* Destination + Country */}
                                    <p className="text-gray-500 text-sm flex items-center gap-1">
                                        <MapPin className="w-4 h-4" />
                                        {pkg.destination} • {pkg.country}
                                    </p>

                                    {/* Duration + Days */}
                                    <div className="flex gap-4 mt-1 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            {pkg.duration}
                                        </span>
                                        <span>{pkg.days} Days</span>
                                    </div>

                                    {/* Type */}
                                    <p className="mt-2 text-xs font-semibold text-[#1C398E] bg-blue-50 inline-block px-3 py-1 rounded-full">
                                        {pkg.type}
                                    </p>

                                    {/* ID (optional but useful) */}
                                    <p className="text-xs text-gray-400 mt-2">
                                        Package ID: {pkg.id}
                                    </p>

                                    {/* Price */}
                                    <div className="flex items-end justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100 mt-4">

                                        <div>
                                            <p className="text-xs text-gray-500 uppercase">
                                                Starting From
                                            </p>

                                            <div className="flex items-baseline gap-1 mt-1">
                                                <span className="text-3xl font-extrabold text-gray-900">
                                                    ₹{pkg.price.toLocaleString("en-IN")}
                                                </span>
                                                <span className="font-bold text-red-500">
                                                    {pkg.priceType}
                                                </span>
                                            </div>
                                        </div>

                                    </div>

                                    {/* Buttons */}
                                    <div className="flex gap-3 mt-4">

                                        <a
                                            href={pkg.pdf}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 bg-gray-800 hover:bg-black text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                                        >
                                            📄 View Details
                                        </a>

                                        <HandleWhatsapp
                                            classStyle="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                                            icon={<MessageSquare className="w-5 h-5" />}
                                            text="Book Now"
                                            whatsNumber="918368744279"
                                            whatsappText={`Hi, I want to book the ${pkg.name} package.`}
                                        />

                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}