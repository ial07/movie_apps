"use client";

import TextTitle from "@/components/TextTitle";

import React, { useEffect, useState } from "react";
import FavoriteEmpty from "./FavoriteEmpty";
import { Movie } from "@/types/movie.type";
import FavoriteNotEmpty from "./FavoriteNotEmpty";

type FavoriteItem = Pick<
  Movie,
  "id" | "title" | "poster_path" | "vote_average" | "overview"
>;

const FavoritePage: React.FC = () => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    const storedFavorites = localStorage.getItem("favorites");
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (err) {
        console.error("Invalid favorites data in localStorage:", err);
      }
    }
  }, []);

  const handleRemoveFavorite = (id: number) => {
    console.log(id);

    const updated = favorites.filter((fav) => fav.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="pt-24 md:pt-40 px-4 md:px-35 z-20 w-full">
      <TextTitle title="Favorites" />
      {favorites.length > 0 ? (
        favorites.map((fav, i) => (
          <div className="my-16" key={i}>
            <FavoriteNotEmpty
              id={fav.id}
              poster_path={
                !fav.poster_path
                  ? "/img/no-movie.jpg"
                  : `https://image.tmdb.org/t/p/w500${fav.poster_path}`
              }
              overview={fav.overview}
              title={fav.title}
              vote_average={fav.vote_average}
              onRemove={handleRemoveFavorite}
            />
          </div>
        ))
      ) : (
        <FavoriteEmpty />
      )}
    </div>
  );
};

export default FavoritePage;
