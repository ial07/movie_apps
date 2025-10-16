import api from "@/config/api.config";
import { MovieCredits, MovieResponse } from "@/types/movie.type";
import { MovieDetail } from "@/types/movieDetail.type";
import { ReleaseCountry } from "@/types/release.type";

export const movieService = {
 async getMovieTrailers(movieId: number) {
    const { data } = await api.get(`/movie/${movieId}/videos`,{
        params:{
          api_key:process.env.NEXT_PUBLIC_API_KEY,
        }
        
    });
    return data; 
  },

  async getDiscoverMovies(page:number=1): Promise<MovieResponse> {
    const { data } = await api.get("/discover/movie",{
        params:{
          api_key:process.env.NEXT_PUBLIC_API_KEY,
          page
        }
        
    });
    return data;
  },
 
  async getTrendingMovies(): Promise<MovieResponse> {
  const { data } = await api.get("/trending/movie/day",{
        params:{api_key:process.env.NEXT_PUBLIC_API_KEY}
  });
  return data;
},
  
  async getMovieById(movieId: number) : Promise<MovieDetail> {
    const { data } = await api.get(`/movie/${movieId}`, {
        params:{api_key:process.env.NEXT_PUBLIC_API_KEY}
    });
    return data;
  },
  
  async getMovieCredits(movieId: number):Promise<MovieCredits> {
    const { data } = await api.get(`/movie/${movieId}/credits`, {
        params:{api_key:process.env.NEXT_PUBLIC_API_KEY}
    });
    return data;
  },

  async getMovieAgeLimit(movieId: number): Promise<string> {
  const { data } = await api.get(`/movie/${movieId}/release_dates`, {
    params: { api_key: process.env.NEXT_PUBLIC_API_KEY },
  });

  const country = data.results.find((r: ReleaseCountry) => r.iso_3166_1 === "IN") || data.results[0];
  let certification = country?.release_dates?.[0]?.certification || "NR"; // NR = Not Rated

  if(certification === "A") {
    certification = "18+"
  }

  return certification;
},

 async searchMovies(query: string, page: number = 1): Promise<MovieResponse> {
    const { data } = await api.get("/search/movie", {
      params: {
        api_key: process.env.NEXT_PUBLIC_API_KEY,
        query,
        page,
      },
    });
    return data;
  },


};
