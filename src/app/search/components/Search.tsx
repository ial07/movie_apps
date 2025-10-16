"use client";

import React from "react";
import SearchPage from "./SearchPage";
import { useSearchParams } from "next/navigation";
import { useSearchMovies } from "@/hooks/useMovie";
import SearchEmpty from "./SearchEmpty";

const Search: React.FC = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const { data, isLoading } = useSearchMovies(query);

  if (isLoading) return <p>Loading...</p>;
  if (!data?.results?.length) return <SearchEmpty />;
  return (
    <div className="pt-24 md:pt-40 px-4 md:px-35 z-20 w-full">
      {data.results.map((m) => (
        <div key={m.id} className="my-20">
          <SearchPage
            id={m.id}
            poster_path={
              !m.poster_path
                ? "/img/no-movie.jpg"
                : `https://image.tmdb.org/t/p/w500${m.poster_path}`
            }
            overview={m.overview}
            title={m.title}
            vote_average={m.vote_average}
          />
        </div>
      ))}
    </div>
  );
};

export default Search;
