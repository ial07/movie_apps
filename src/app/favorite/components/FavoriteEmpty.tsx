"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const FavoriteEmpty: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-6 mt-20">
      <Image src="/img/empty-movie.svg" width={200} height={200} alt="Empty" />
      <span className="text-md font-bold text-white">Data Empty</span>
      <span className="text-sm text-neutral-400">
        You don&apos;t have a favorite movie yet
      </span>
      <Link href="/" passHref>
        <Button
          className="bg-primary-300 hover:bg-primary-200 w-75 rounded-full h-13 cursor-pointer"
          size={"lg"}
        >
          Explore Movie
        </Button>
      </Link>
    </div>
  );
};

export default FavoriteEmpty;
