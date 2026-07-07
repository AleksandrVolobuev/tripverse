import { Rocket } from "lucide-react";
import image from '../assets/image4.webp'

export default function FutureExpansion() {
    return (
        <section className="relative py-24 md:py-32 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={image}
                    alt="Global travel"
                    loading="lazy"
                    className="w-full h-full object-cover"
                />
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/75 to-blue-900/60"></div>
                {/* Subtle gold gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold mb-6">
                    <Rocket className="w-4 h-4" />
                    Future Expansion
                </div>

                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    Expanding Our <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">Horizons</span>
                </h2>

                {/* Sir ka exact sentence - word to word */}
                <p className="text-white/90 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                    TripVerse Travel is planning to expand globally with multiple branches and enhanced travel solutions.
                </p>
                <p className="text-white/90 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                    We aim to build a strong international presence, offering seamless travel experiences across multiple countries. Our focus is on innovation, customer satisfaction, and trusted global partnerships.</p>

                {/* Decorative line */}
                <div className="mt-8 w-20 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 mx-auto rounded-full"></div>
            </div>
        </section>
    );
}