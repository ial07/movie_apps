"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import TextTitle from "@/components/TextTitle";
import Trending from "./Trending";
import NewRelease from "./NewRelease";
import { useMovieTrailer, useTrendingMovies } from "@/hooks/useMovie";
import { Video } from "@/types/video.type";
import Link from "next/link";
import Hero from "@/components/Hero";
import TrailerFrame from "@/components/TrailerFrame";
import Image from "next/image";

const HomePage: React.FC = () => {
  const { data: dataTrending, isLoading } = useTrendingMovies();
  const movieId = dataTrending?.results[0].id; // contoh ID (ganti sesuai data)
  const [showTrailer, setShowTrailer] = useState(false);
  const { data } = useMovieTrailer(movieId ?? 0);

  if (isLoading) return <>Loading....</>;

  const trailer: Video = data?.results?.find(
    (v: Video) => v.type === "Trailer" && v.site === "YouTube"
  );

  return (
    <div>
      <div className="relative h-140 md:h-205">
        <Hero
          image={
            !dataTrending?.results[0].backdrop_path
              ? "/img/no-movie.jpg"
              : `https://image.tmdb.org/t/p/w500${dataTrending?.results[0].backdrop_path}`
          }
        />
        <div className="pt-55 md:pt-75 px-4 md:px-35 z-20 w-full md:w-1/2">
          <TextTitle
            title={dataTrending?.results[0].title || ""}
            sizeMd="large"
          />
          <p className="text-sm md:text-md text-neutral-400 mb-6 md:mb-12 line-clamp-4">
            {dataTrending?.results[0].overview}
          </p>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <Button
              onClick={() => setShowTrailer(true)}
              className="bg-primary-300 hover:bg-primary-200 rounded-full p-2 cursor-pointer h-13 w-full md:w-60"
            >
              Watch Trailer
              <Image src="/Icon/Play.svg" width={20} height={20} alt="Play" />
            </Button>
            <Link href={`/detail/${movieId}`} passHref className="w-full">
              <Button className="backdrop-blur-sm bg-neutral-900/40 hover:bg-neutral-900 border-neutral-900 border rounded-full p-2 cursor-pointer h-13 w-full md:w-60">
                See Detail
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-35 w-full z-20 mb-20">
        <TextTitle title="Trending Now" />
        <Trending />
      </div>
      <div className="px-4 md:px-35 w-full z-20">
        <TextTitle title="New Release" />
        <NewRelease />
      </div>

      {/* Modal Trailer */}
      {showTrailer && trailer && (
        <TrailerFrame videoKey={trailer.key} setShowTrailer={setShowTrailer} />
      )}
    </div>
  );
};

export default HomePage;
