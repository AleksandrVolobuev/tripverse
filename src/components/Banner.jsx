import React from 'react';
import img4 from '../assets/image4.webp';
import { Globe } from 'lucide-react';

const Banner = ({ tag, head, desc }) => {
    return (
        <>
            {/* Hero Banner */}
            <section className="relative py-40  overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={img4}
                        loading="lazy"
                        alt="Services"
                        className="w-full h-full object-cover"
                    />

                    {/* DARK OVERLAY */}
                    <div className="absolute inset-0 bg-black/60"></div>
                    {/* Optional gradient (better look) */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
                </div>
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold mb-6">
                        <Globe className="w-4 h-4" />
                        {tag}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                        {head}
                    </h1>
                    <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto">
                        {desc}
                    </p>
                </div>
            </section>

        </>
    )
}

export default Banner