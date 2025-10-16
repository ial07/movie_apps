import { Cast } from "./cast.type";
import { Crew } from "./crew.type";

export type Movie ={
    id:number;
    adult:boolean;
    poster_path:string;
    backdrop_path:string;
    title:string;
    original_title:string;
    overview:string;
    media_type:string;
    popularity:number;
    release_date:string;
    video:boolean;
    vote_average:number;
    vote_count:number;
}

export interface MovieResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface MovieCredits {
  id: number
  cast: Cast[]
  crew: Crew[]
}