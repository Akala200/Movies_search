import axios from "axios";
import { MovieSearchItem, MovieDetail } from "../types/movie";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export interface SearchResponse {
  Search?: MovieSearchItem[];
  totalResults?: string;
  Response?: string;
}

export const searchMovies = async (title: string): Promise<SearchResponse> => {
  const res = await axios.get<SearchResponse>(`${API_BASE}/movies/search`, {
    params: { title },
  });
  return res.data;
};

export const getMovie = async (id: string): Promise<MovieDetail> => {
  const res = await axios.get<MovieDetail>(`${API_BASE}/movies/${id}`);
  return res.data;
};

export const getRecent = async (): Promise<string[]> => {
  const res = await axios.get<string[]>(`${API_BASE}/movies/recent`);
  return res.data;
};
