export interface ReleaseDateInfo {
  certification: string;
  iso_639_1: string;
  note: string;
  release_date: string;
  type: number;
}

export interface ReleaseCountry {
  iso_3166_1: string;
  release_dates: ReleaseDateInfo[];
}

export interface ReleaseDatesResponse {
  id: number;
  results: ReleaseCountry[];
}
