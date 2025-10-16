"use client";

import BoxMovie from "@/components/BoxMovie";
import { Button } from "@/components/ui/button";
import { useDiscoverMovies } from "@/hooks/useMovie";
import { Movie } from "@/types/movie.type";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const NewRelease: React.FC = () => {
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState<Movie[]>([]);
  const { data, isLoading, isFetching, error } = useDiscoverMovies(page);

  useEffect(() => {
    if (data?.results) {
      setMovies((prev) => {
        // Hindari duplikat jika data sama
        const newMovies = data.results.filter(
          (m) => !prev.some((p) => p.id === m.id)
        );
        return [...prev, ...newMovies];
      });
    }
  }, [data]);

  if (isLoading && page === 1) return <p>Loading...</p>;
  if (error) return <p>Something went wrong.</p>;

  return (
    <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-10 relative">
      {movies.map((d) => (
        <BoxMovie
          key={d.id}
          id={d.id}
          image={
            !d.poster_path
              ? "/img/no-movie.jpg"
              : `https://image.tmdb.org/t/p/w500${d.poster_path}`
          }
          title={d.title}
          rating={d.vote_average}
        />
      ))}

      <div className="absolute bottom-0 inset-x-0 h-100 bg-gradient-to-b from-black/50 to-black z-10"></div>
      <Button
        onClick={() => setPage((prev) => prev + 1)}
        disabled={isFetching}
        className="absolute backdrop-blur-sm bg-neutral-900/60 hover:bg-neutral-900 border-neutral-900 border rounded-full p-2 cursor-pointer h-13 w-60 z-50 bottom-25 md:bottom-50 right-1/2 translate-x-1/2"
      >
        {isFetching ? "Loading..." : "Load More"}
      </Button>
    </div>
  );
};

export default NewRelease;
