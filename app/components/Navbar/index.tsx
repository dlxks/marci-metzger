"use client";

import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";

const Navbarin: React.FC = () => {
  const [isShrunk, setIsShrunk] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsShrunk(true);
      } else {
        setIsShrunk(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/70 shadow-md transition-all duration-300 ${
        isShrunk ? "py-1" : "py-4"
      }`}
    >
      <Navbar isShrunk={isShrunk} />
    </header>
  );
};

export default Navbarin;
