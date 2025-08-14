
export interface MovieSearchItem {
  Title?: string;
  Year?: string;
  imdbID?: string;
  Type?: string;
  Poster?: string;
}

export interface MovieSearchResponse {
  Search?: MovieSearchItem[];
  TotalResults?: string;
  Response?: string;
}

export interface MovieDetail {
  Title?: string;
  Year?: string;
  Plot?: string;
  Poster?: string;
  imdbRating?: string;
  imdbID?: string;
}


export interface MovieDetailSingle {
  title?: string;
  year?: string;
  rated?: string;
  released?: string;
  runtime?: string;
  genre?: string;
  director?: string;
  writer?: string;
  actors?: string;
  plot?: string;
  language?: string;
  country?: string;
  awards?: string;
  poster?: string;
  imdbRating?: string;
  imdbID?: string;
  type?: string;
}
