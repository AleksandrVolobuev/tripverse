import { useState } from "react";
import { X, MapPin, Camera, Expand } from "lucide-react";

import Heading from "../components/Heading";
import Banner from "../components/Banner";
import { galleryImages } from "../data/gallery";



export default function ImageGallery() {
    const [lightboxImage, setLightboxImage] = useState(null);


    return (
        <>
            <Banner
                tag="Explore Moments"
                head="Our Gallery"
                desc="A glimpse of unforgettable journeys, beautiful destinations, and happy travel experiences with TripVerse Travel."
            />
            <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">

                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className=" mb-10">
                        <Heading
                            head="Explore Destinations"
                            subHead="Get inspired by stunning locations handpicked by our travelers"
                        />
                    </div>


                    {/* Masonry Gallery Grid */}
                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
                        {galleryImages.map((image) => (
                            <div
                                key={image.id}
                                className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-2xl bg-gray-100"
                                onClick={() => setLightboxImage(image)}
                            >
                                <img
                                    src={image.src}
                                    loading="lazy"
                                    alt={image.location}
                                    className={`w-full object-cover transition duration-500 group-hover:scale-105 ${image.height === "tall" ? "h-" : "h-"
                                        }`}
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                {/* Content Overlay */}
                                <div className="absolute inset-0 p-5 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="flex items-center gap-1.5 text-white/90 text-xs mb-1">
                                                <MapPin size={14} />
                                                <span>{image.location}</span>
                                            </div>
                                            <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
                                                {image.category}
                                            </span>
                                        </div>
                                        <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
                                            <Expand size={16} className="text-white" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>


                </div>

                {/* Lightbox Modal */}
                {lightboxImage && (
                    <div
                        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
                        onClick={() => setLightboxImage(null)}
                    >
                        <button
                            onClick={() => setLightboxImage(null)}
                            className="absolute top-5 right-5 bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition"
                            aria-label="Close gallery"
                        >
                            <X size={24} className="text-white" />
                        </button>

                        <div
                            className="max-w-5xl max-h- relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={lightboxImage.src}
                                alt={lightboxImage.location}
                                loading="lazy"
                                className="max-w-full max-h- object-contain rounded-lg shadow-2xl"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 rounded-b-lg">
                                <div className="flex items-center gap-2 text-white">
                                    <MapPin size={18} />
                                    <h3 className="text-lg font-semibold">{lightboxImage.location}</h3>
                                    <span className="text-sm bg-white/20 px-3 py-1 rounded-full ml-2">
                                        {lightboxImage.category}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </section>
        </>

    );
}