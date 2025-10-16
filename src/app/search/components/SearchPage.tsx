"use client";

import { useMovieTrailer } from "@/hooks/useMovie";
import { Video } from "@/types/video.type";
import { Heart, PlayCircle } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import TrailerFrame from "@/components/TrailerFrame";
import toast from "react-hot-toast";
import { Movie } from "@/types/movie.type";

type SearchPageProps = {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  overview: string;
};

const SearchPage: React.FC<SearchPageProps> = ({
  id,
  overview,
  poster_path,
  title,
  vote_average,
}) => {
  const [liked, setLiked] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  const { data: movieTrailer, isLoading: loadingTrailer } = useMovieTrailer(id);

  const trailer = movieTrailer?.results?.find(
    (v: Video) => v.type === "Trailer" && v.site === "YouTube"
  );

  useEffect(() => {
    const storedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );
    const isFavorite = storedFavorites.some((m: Movie) => m.id === id);
    setLiked(isFavorite);
  }, [id]);

  const handleLike = useCallback(() => {
    const newValue = !liked;
    setLiked(newValue);

    const storedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const movieData: Pick<
      Movie,
      "id" | "title" | "poster_path" | "vote_average" | "overview"
    > = {
      id,
      title,
      poster_path: poster_path || "",
      vote_average,
      overview,
    };

    let updatedFavorites;

    if (newValue) {
      // Add to favorites
      updatedFavorites = [...storedFavorites, movieData];
      toast.success("Success Add to Favorites", {
        id: "favorite-toast",
        style: {
          background: "#00000040",
          color: "#fff",
        },
      });
    } else {
      // Remove from favorites
      updatedFavorites = storedFavorites.filter((m: Movie) => m.id !== id);
      toast("Removed from Favorites", {
        id: "favorite-toast",
        style: {
          background: "#00000040",
          color: "#fff",
        },
      });
    }

    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));

    toast.dismiss("favorite-toast");
  }, [liked, id, title, poster_path, vote_average, overview]);

  return (
    <div>
      <div className="flex gap-4">
        <Image
          src={poster_path}
          width={200}
          height={200}
          alt="Favorite"
          className="rounded-xl"
          unoptimized
        />
        <div className="flex flex-col gap-2 md:gap-3 mt-5 md:mt-0 w-full">
          <Link href={`/detail/${id}`} passHref>
            <h1 className="text-white font-bold hover:text-neutral-200 cursor-pointer">
              <span className="hidden md:inline display-xs">{title}</span>
              <span className="inline md:hidden text-lg">{title}</span>
            </h1>
          </Link>
          <div className="flex items-center gap-2">
            <Image src="/Icon/Star.svg" width={15} height={15} alt="star" />
            <span className="text-sm md:text-md text-neutral-50">
              {Number(vote_average).toFixed(1)}/10
            </span>
          </div>
          <p className="text-sm md:text-md text-neutral-400 line-clamp-2 overflow-ellipsis">
            {overview}
          </p>

          <Button
            disabled={loadingTrailer}
            onClick={() => setShowTrailer(true)}
            className="bg-primary-300 hover:bg-primary-200 rounded-full p-2 cursor-pointer h-13 w-full md:w-60 mt-6 hidden md:flex"
          >
            Watch Trailer
            <PlayCircle className="bg-white text-primary-300 rounded-full" />
          </Button>
        </div>
        <div className="w-50 hidden md:flex justify-end">
          <motion.div
            whileTap={{ scale: 0.85 }}
            onClick={handleLike}
            className="w-11 h-11 bg-neutral-950/60 flex items-center justify-center rounded-full border border-neutral-900 cursor-pointer relative"
          >
            <AnimatePresence mode="wait">
              {liked ? (
                <motion.div
                  key="heart-red"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1.1 }}
                  exit={{ scale: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                >
                  <Image
                    src="/Icon/heart-red.svg"
                    width={25}
                    height={25}
                    alt="heart-red"
                    className="mt-1"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="heart-white"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                >
                  <Heart width={25} className="text-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-6 md:hidden">
        <Button
          onClick={() => setShowTrailer(true)}
          className="bg-primary-300 hover:bg-primary-200 rounded-full p-2 cursor-pointer h-13 w-[83%]"
        >
          Watch Trailer
          <PlayCircle className="bg-white text-primary-300 rounded-full" />
        </Button>
        <motion.div
          whileTap={{ scale: 0.85 }}
          onClick={handleLike}
          className="w-11 h-11 bg-neutral-950/60 flex items-center justify-center rounded-full border border-neutral-900 cursor-pointer relative"
        >
          <AnimatePresence mode="wait">
            {liked ? (
              <motion.div
                key="heart-red"
                initial={{ scale: 0 }}
                animate={{ scale: 1.1 }}
                exit={{ scale: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                }}
              >
                <Image
                  src="/Icon/heart-red.svg"
                  width={25}
                  height={25}
                  alt="heart-red"
                  className="mt-1"
                />
              </motion.div>
            ) : (
              <motion.div
                key="heart-white"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                }}
              >
                <Heart width={25} className="text-white" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
      {showTrailer && trailer && (
        <TrailerFrame videoKey={trailer.key} setShowTrailer={setShowTrailer} />
      )}
    </div>
  );
};

export default SearchPage;
