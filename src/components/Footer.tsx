"use client";

import Image from "next/image";
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="px-4 md:px-35 flex flex-col md:flex-row items-start md:items-center justify-center md:justify-between w-full gap-2 h-30 z-50">
      <Image
        src="/Icon/Logo.svg"
        width={100}
        height={100}
        alt="Logo"
        className="me-20"
      />

      <span className="text-xs md:text-md text-neutral-600">
        Copyright ©2025 Movie Explorer
      </span>
    </footer>
  );
};

export default Footer;
