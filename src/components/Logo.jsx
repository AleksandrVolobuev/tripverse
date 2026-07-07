import React from "react";
import { useNavigate } from "react-router-dom";

const Logo = ({ isScrolled }) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate("/")}
            className="flex items-center gap-2 cursor-pointer flex-shrink-0"
        >
            <h1
  className={`font-bold tracking-wide transition-all duration-300 
  ${isScrolled ? "text-xl" : "text-2xl"} 
  bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 
  bg-clip-text text-transparent`}
>
  TripVerse
</h1>

        </div>
    );
};

export default Logo;