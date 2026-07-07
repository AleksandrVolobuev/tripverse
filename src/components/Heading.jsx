import React from 'react'

const Heading = ({ head, subHead, badge }) => {
    return (
        <>
            {/* Heading */}
            <div className="mb-12">
                {badge && (
                    <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        {badge}
                    </div>
                )}

                <h2 className="text-3xl md:text-4xl font-bold text-[#1C398E]">
                    {head}
                </h2>
                <p className="text-[#F0B100] italic">
                    {subHead}
                </p>
            </div>
        </>
    )
}

export default Heading