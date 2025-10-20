"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "motion/react";

type BoxMovieProps = {
  id: number;
  image: string;
  index?: number;
  title: string;
  rating: number;
};

const BoxMovie: React.FC<BoxMovieProps> = ({
  id,
  image,
  title,
  index,
  rating,
}) => {
  return (
    <div className="p-1">
      <Link href={`/detail/${id}`} passHref className="cursor-pointer">
        <motion.div
          whileHover={{
            scale: 1.1,
            transition: { duration: 0.2 },
          }}
          className="flex h-80 overflow-hidden p-0 rounded-xl relative"
        >
          <Image
            src={image}
            width={500}
            height={500}
            className="object-cover w-full"
            alt="img"
            unoptimized
          />
          {index && (
            <div className="absolute text-white backdrop-blur-sm bg-neutral-900/60 w-12 h-12 flex items-center justify-center rounded-full m-3">
              {index}
            </div>
          )}
        </motion.div>
      </Link>
      <Link
        href={`/detail/${id}`}
        passHref
        className="text-white hover:text-neutral-200 cursor-pointer line-clamp-1 overflow-hidden text-md md:text-lg mt-3"
      >
        {title}
      </Link>
      <div className="flex items-center gap-2">
        <Image src="/Icon/Star.svg" width={15} height={15} alt="star" />
        <span className="text-sm md:text-md text-neutral-400">
          {Number(rating).toFixed(1)}/10
        </span>
      </div>
    </div>
  );
};

export default BoxMovie;
