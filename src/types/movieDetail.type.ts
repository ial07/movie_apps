export interface MovieDetail {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  runtime: number
  genres: { id: number; name: string }[]
  vote_average: number
  tagline?: string
}
