import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { useRef } from "react";
import Heading from "./Heading";
import { reviews } from "../data/Review";



const StarRating = ({ rating }) => {
    return (
        <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    className={`w-4 h-4 ${i < rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-gray-200 text-gray-200'
                        }`}
                />
            ))}
        </div>
    );
};

export default function ReviewsSection() {
    const scrollRef = useRef();
    const avgRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);

    const scroll = (direction) => {
        const container = scrollRef.current;
        const card = container.querySelector("div"); // first card
        const cardWidth = card.offsetWidth + 24; // gap bhi add (gap-6 = 24px)

        if (direction === "left") {
            container.scrollBy({ left: -cardWidth, behavior: "smooth" });
        } else {
            container.scrollBy({ left: cardWidth, behavior: "smooth" });
        }
    };

    return (
        <section className="bg-[#F3F4F5] py-14 px-1">
            <div className="max-w-7xl px-6 mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <Heading
                        head="Loved by Travelers"
                        subHead={`${avgRating}★ average from 10,000+ verified reviews`}
                    />
                    {/* Arrows */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => scroll("left")}
                            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-50 transition"
                            aria-label="Previous review"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        <button
                            onClick={() => scroll("right")}
                            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-50 transition"
                            aria-label="Next review"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                {/* Scroll Cards */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 scroll-smooth"
                >
                    {reviews.map((review) => (
                        <div
                            key={review.id}
                            className="min-w-[100%] sm:min-w-[50%] md:min-w-[33.33%] lg:min-w-[25%] 
                   bg-white rounded-2xl p-5 shadow-sm hover:shadow-md 
                   transition snap-start flex flex-col"
                        >
                            <Quote className="w-7 h-7 text-blue-100 mb-3" />

                            <div className="flex items-center justify-between mb-3">
                                <StarRating rating={review.rating} />
                                <span className="text-xs text-gray-500">{review.date}</span>
                            </div>

                            <p className="text-gray-700 leading-relaxed mb-5 flex-grow text-sm">
                                "{review.review}"
                            </p>

                            <div className="border-t border-gray-100 pt-4 mt-auto">
                                <div className="flex items-center gap-3">
                                    <img
                                        src={review.avatar}
                                        loading="lazy"
                                        alt={review.name}
                                        className="w-10 h-10 rounded-full object-cover"
                                    />
                                    <div>
                                        <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                                        <p className="text-xs text-gray-500">{review.location} · {review.trip}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>



            </div>
        </section>
    );
}