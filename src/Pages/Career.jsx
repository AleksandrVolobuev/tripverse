import React from "react";
import Banner from "../components/Banner";

export default function CareersSection() {
    return (
        <section className="w-full  bg-gray-100">
            <Banner
                tag="Join Our Team"
                head="Career"
                desc="Explore opportunities and grow your future in the travel industry with our support team."
            />
            {/* Ek hi container sabke liye */}
            <div className="py-20 px-6 md:px-32 bg-gray-50">


                {/* Heading */}
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1C398E]">
                        Careers
                    </h2>
                    <p className="text-[#F0B100] italic">
                        We are always hiring passionate individuals.
                    </p>
                </div>

                {/* Intro */}
                <div className="py-12">
                    <p className="text-xs text-gray-500 uppercase mb-2">Future Horizons</p>
                    <h2 className="text-3xl font-semibold text-gray-800 max-w-xl">
                        Join our global collective of curators, dreamers, and visionaries.
                    </h2>
                </div>

                {/* Cards */}
                <div className="pb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full-time */}
                    <div className="bg-white p-6 rounded-2xl shadow">
                        <h3 className="font-semibold text-lg">Full-time Jobs</h3>
                        <p className="text-sm text-gray-500 mt-2">
                            Explore opportunities across our global teams.
                        </p>
                    </div>

                    {/* Work from home */}
                    <div className="bg-blue-900 text-white p-6 rounded-2xl shadow flex flex-col justify-between">
                        <h3 className="font-semibold text-lg">Work From Home</h3>
                        <p className="text-sm mt-2">
                            Remote opportunities available worldwide.
                        </p>
                    </div>

                    {/* Internship */}
                    <div className="bg-gray-200 p-6 rounded-2xl shadow">
                        <h3 className="font-semibold text-lg">Internship Programs</h3>
                        <p className="text-sm text-gray-600 mt-2">
                            Kickstart your career with hands-on experience.
                        </p>
                    </div>

                    {/* Collaboration */}
                    <div className="bg-yellow-200 p-6 rounded-2xl shadow">
                        <h3 className="font-semibold text-lg">Collaboration Opportunities</h3>
                        <p className="text-sm text-gray-700 mt-2">
                            Partner with us to build impactful experiences.
                        </p>
                    </div>
                </div>

                {/* CTA */}
                <div className="pb-16">
                    <div className="bg-white rounded-2xl shadow p-8 text-center">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            Ready to Elevate Your Career?
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Send your portfolio and a brief introduction to our team.
                        </p>

                        <div className="mt-6">
                            Apply at:{" "}
                            <a
                                href="mailto:Career@TripVerseTravel"
                                className="text-blue-600 font-medium underline"
                            >
                                Career@TripVerseTravel
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}