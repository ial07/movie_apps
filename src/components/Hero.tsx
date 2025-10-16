"use client";

import Image from "next/image";
import React from "react";

type HeroProps = {
  image: string;
};

const Hero: React.FC<HeroProps> = ({ image }) => {
  return (
    <div className="absolute w-full h-100 md:h-205 -z-10">
      <Image src={image} className="object-cover" fill alt="hero" unoptimized />
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black z-10"></div>
    </div>
  );
};

export default Hero;
