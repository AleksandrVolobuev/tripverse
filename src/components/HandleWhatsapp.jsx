import React from 'react'

const HandleWhatsapp = ({ classStyle, text, whatsappText, whatsNumber, onClick, icon }) => {
    const whatsappNumber = whatsNumber;

    const handleWhatsApp = () => {
        window.open(
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`,
            "_blank"
        );

        if (onClick) onClick();
    };

    return (
        <button
            onClick={handleWhatsApp}
            className={`flex cursor-pointer bg-[#1C398E] hover:bg-[#F0B100] items-center justify-center gap-2 ${classStyle}`}
        >
            {icon && icon}
            {text}
        </button>
    );
};

export default HandleWhatsapp