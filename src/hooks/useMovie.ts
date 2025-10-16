"use client";

import { movieService } from "@/service/movie.service";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useDiscoverMovies(page:number = 1) {
  return useQuery({
    queryKey: ["discover-movies", page],
    queryFn: () => movieService.getDiscoverMovies(page),
    staleTime: 1000 * 60 * 5, 
    placeholderData: keepPreviousData,
  });
}

export function useMovieById(movieId: number) {
  return useQuery({
    queryKey: ["movie", movieId],
    queryFn: () => movieService.getMovieById(movieId),
    enabled: !!movieId,
  });
}

export function useTrendingMovies() {
  return useQuery({
    queryKey: ["trending-movies"],
    queryFn: movieService.getTrendingMovies,
    staleTime: 1000 * 60 * 5, // 5 menit
  });
}

export function useMovieTrailer(movieId: number) {
  return useQuery({
    queryKey: ["movie-trailer", movieId],
    queryFn: () => movieService.getMovieTrailers(movieId),
    enabled: !!movieId, // hanya jalan kalau movieId ada
  });
}

export function useMovieCredits(movieId: number) {
  return useQuery({
    queryKey: ["movie-credits", movieId],
    queryFn: () => movieService.getMovieCredits(movieId),
    enabled: !!movieId,
  });
}


export function useMovieAgeLimit(movieId: number) {
  return useQuery({
    queryKey: ["movie-agelimit", movieId],
    queryFn: () => movieService.getMovieAgeLimit(movieId),
    enabled: !!movieId,
  });
}

export function useSearchMovies(query: string, page: number = 1) {
  return useQuery({
    queryKey: ["search-movies", query, page],
    queryFn: () => movieService.searchMovies(query, page),
    enabled: !!query, // hanya fetch jika query ada
    staleTime: 1000 * 60 * 5,
    placeholderData: keepPreviousData,
  });
}

