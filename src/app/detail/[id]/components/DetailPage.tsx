"use client";

import Hero from "@/components/Hero";
import TextTitle from "@/components/TextTitle";
import { Cast } from "@/types/cast.type";
import { Crew } from "@/types/crew.type";
import { MovieDetail } from "@/types/movieDetail.type";
import Image from "next/image";
import React, { useCallback, useState } from "react";
import { CalendarDays, Heart } from "lucide-react";
import { useMovieAgeLimit, useMovieTrailer } from "@/hooks/useMovie";
import { Button } from "@/components/ui/button";
import { Video } from "@/types/video.type";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";
import TrailerFrame from "@/components/TrailerFrame";
import { Movie } from "@/types/movie.type";
import { formatDate } from "@/lib/dataFormat";

interface DetailPageProps {
  movie: MovieDetail;
  topCast: Cast[];
  topCrew: Crew[];
}

const DetailPage: React.FC<DetailPageProps> = ({ movie, topCast, topCrew }) => {
  const [showTrailer, setShowTrailer] = useState(false);
  const [liked, setLiked] = useState(false);
  const { data: movieTrailer, isLoading: loadingTrailer } = useMovieTrailer(
    movie.id ?? 0
  );
  const { data } = useMovieAgeLimit(movie.id);

  const trailer = movieTrailer?.results?.find(
    (v: Video) => v.type === "Trailer" && v.site === "YouTube"
  );

  const handleLike = useCallback(() => {
    const newValue = !liked;
    setLiked(newValue);

    // Ambil data favorites lama
    const storedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    // Buat objek movie (ganti sesuai data yang kamu punya)
    const movieData: Pick<
      Movie,
      "id" | "title" | "poster_path" | "vote_average" | "overview"
    > = {
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path || "",
      vote_average: movie.vote_average,
      overview: movie.overview,
    };

    let updatedFavorites;

    if (newValue) {
      // Tambahkan movie baru ke list favorit
      updatedFavorites = [...storedFavorites, movieData];
      toast.success("Success Add to Favorites", {
        id: "favorite-toast",
        style: {
          background: "#00000040",
          color: "#fff",
        },
      });
    } else {
      // Hapus movie dari list favorit
      updatedFavorites = storedFavorites.filter(
        (m: Movie) => m.id !== movie.id
      );
      toast("Removed from Favorites", {
        id: "favorite-toast",
        style: {
          background: "#00000040",
          color: "#fff",
        },
      });
    }

    // Simpan kembali ke localStorage
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  }, [liked, movie]);

  return (
    <>
      <div className="relative h-170 md:h-205">
        <Hero
          image={
            !movie.backdrop_path
              ? "/img/no-movie.jpg"
              : `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
          }
        />
        <div className="pt-55 md:pt-80 px-4 md:px-35 z-20 w-full">
          <div className="flex items-start gap-8">
            <div className="h-43 md:h-100 w-50 md:w-80">
              <Image
                src={
                  !movie.poster_path
                    ? "/img/no-movie.jpg"
                    : `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                }
                height={500}
                width={500}
                alt={movie.title}
                unoptimized
                className="rounded-xl"
              />
            </div>

            <div className="flex flex-col gap-0 md:gap-6 w-full">
              <TextTitle title={movie.title || ""} sizeMd="large" />
              <div className="flex items-center gap-2">
                <CalendarDays width={18} className="text-white" />
                <span className="text-sm md:text-md text-white">
                  {formatDate(movie.release_date)}
                </span>
              </div>

              <div className="hidden md:flex flex-col md:flex-row items-center gap-4">
                <Button
                  disabled={loadingTrailer}
                  onClick={() => setShowTrailer(true)}
                  className="bg-primary-300 hover:bg-primary-200 rounded-full p-2 cursor-pointer h-13 w-full md:w-60"
                >
                  Watch Trailer
                  <Image
                    src="/Icon/Play.svg"
                    width={20}
                    height={20}
                    alt="Play"
                  />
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

              <div className="hidden md:grid grid-cols-3 gap-5">
                <div className="w-full p-5 flex flex-col items-center justify-center bg-black border border-neutral-800 rounded-2xl gap-3">
                  <Image
                    src="/Icon/Star.svg"
                    width={20}
                    height={20}
                    alt="Star"
                  />
                  <span className="text-xs md:text-md text-white">Rating</span>
                  <span className="text-lg md:text-xl text-white font-semibold">
                    {Number(movie.vote_average).toFixed(1)}/10
                  </span>
                </div>

                <div className="w-full p-5 flex flex-col items-center justify-center bg-black border border-neutral-800 rounded-2xl gap-3">
                  <Image
                    src="/Icon/video.svg"
                    width={20}
                    height={20}
                    alt="Video"
                  />
                  <span className="text-xs md:text-md text-white">Genre</span>
                  <span className="text-lg md:text-xl text-white font-semibold">
                    {movie.genres[0].name}
                  </span>
                </div>

                <div className="w-full p-5 flex flex-col items-center justify-center bg-black border border-neutral-800 rounded-2xl gap-3">
                  <Image
                    src="/Icon/emoji-happy.svg"
                    width={20}
                    height={20}
                    alt="emoji-happy"
                  />
                  <span className="text-xs md:text-md text-white">
                    Age Limit
                  </span>
                  <span className="text-lg md:text-xl text-white font-semibold">
                    {data}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="md:hidden w-full">
            <div className="flex flex-row items-center gap-4  my-10">
              <Button
                onClick={() => setShowTrailer(true)}
                className="bg-primary-300 hover:bg-primary-200 rounded-full p-2 cursor-pointer h-13 w-[83%]"
              >
                Watch Trailer
                <Image src="/Icon/Play.svg" width={20} height={20} alt="Play" />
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

            <div className="grid grid-cols-3 gap-5">
              <div className="w-full p-5 flex flex-col items-center justify-center bg-black border border-neutral-800 rounded-2xl gap-3">
                <Image src="/Icon/Star.svg" width={20} height={20} alt="Star" />
                <span className="text-xs md:text-md text-white">Rating</span>
                <span className="text-lg md:text-xl text-white font-semibold">
                  {Number(movie.vote_average).toFixed(1)}/10
                </span>
              </div>

              <div className="w-full p-5 flex flex-col items-center justify-center bg-black border border-neutral-800 rounded-2xl gap-3">
                <Image
                  src="/Icon/Video.svg"
                  width={20}
                  height={20}
                  alt="Video"
                />
                <span className="text-xs md:text-md text-white">Genre</span>
                <span className="text-lg md:text-xl text-white font-semibold">
                  {movie.genres[0].name}
                </span>
              </div>

              <div className="w-full p-5 flex flex-col items-center justify-center bg-black border border-neutral-800 rounded-2xl gap-3">
                <Image
                  src="/Icon/emoji-happy.svg"
                  width={20}
                  height={20}
                  alt="emoji-happy"
                />
                <span className="text-xs md:text-md text-white">Age Limit</span>
                <span className="text-lg md:text-xl text-white font-semibold">
                  {data}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-35 w-full z-20 mb-20">
        <TextTitle title="Overview" />
        <p className="text-neutral-400">{movie.overview}</p>
      </div>

      <div className="px-4 md:px-35 w-full z-20 mb-20">
        <TextTitle title="Cast & Crew" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-10 mt-6 mb-10">
          {topCast.map((c, i) => (
            <div className="flex items-center gap-4" key={i}>
              <Image
                src={
                  c.profile_path
                    ? `https://image.tmdb.org/t/p/w500${c.profile_path}`
                    : "/Icon/emoji-happy.svg"
                }
                width={70}
                height={100}
                alt={c.name}
                unoptimized
                className="rounded-lg"
              />

              <div className="flex flex-col gap-2">
                <span className="text-sm md:text-md text-white font-semibold">
                  {c.name}
                </span>
                <span className="text-sm md:text-md text-neutral-400">
                  {c.character}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-10">
          {topCrew.map((c, i) => (
            <div className="flex items-center gap-4" key={i}>
              <Image
                src={
                  c.profile_path
                    ? `https://image.tmdb.org/t/p/w500${c.profile_path}`
                    : "/Icon/emoji-happy.svg"
                }
                width={70}
                height={100}
                alt={c.name}
                unoptimized
                className="rounded-lg"
              />

              <div className="flex flex-col gap-2">
                <span className="text-sm md:text-md text-white font-semibold">
                  {c.name}
                </span>
                <span className="text-sm md:text-md text-neutral-400">
                  {c.job}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showTrailer && trailer && (
        <TrailerFrame videoKey={trailer.key} setShowTrailer={setShowTrailer} />
      )}
    </>
  );
};

export default DetailPage;
