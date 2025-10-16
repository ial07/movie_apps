"use client";

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import BoxMovie from "@/components/BoxMovie";
import { useTrendingMovies } from "@/hooks/useMovie";

const Trending: React.FC = () => {
  const { data, isLoading, error } = useTrendingMovies();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong.</p>;
  return (
    <Carousel
      opts={{
        align: "start",
      }}
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
      className="w-full mt-10"
    >
      <CarouselContent>
        {data?.results.map((d, i) => (
          <CarouselItem key={d.id} className="basis-1/2 md:basis-1/5">
            <BoxMovie
              id={d.id}
              image={
                !d.poster_path
                  ? "/img/no-movie.jpg"
                  : `https://image.tmdb.org/t/p/w500${d.poster_path}`
              }
              title={d.title}
              index={i + 1}
              rating={d.vote_average}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

export default Trending;
