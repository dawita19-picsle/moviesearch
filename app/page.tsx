"use client";

import { useState } from "react";
import { Movie, MovieCard } from "../components/MovieCard";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [favorites, setFavorites] = useLocalStorage<Movie[]>("cine-favorites", []);

  const searchMovies = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
    
    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`);
      const data = await res.json();
      if (data.Search) {
        setMovies(data.Search);
      } else {
        setMovies([]);
      }
    } catch (err) {
      console.error("Failed to fetch movies", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (movie: Movie) => {
    setFavorites((prev) => {
      const exists = prev.some((m) => m.imdbID === movie.imdbID);
      if (exists) {
        return prev.filter((m) => m.imdbID !== movie.imdbID);
      } else {
        return [...prev, movie];
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* 1. Main Search & Grid Section */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* Search Bar UI */}
        <form onSubmit={searchMovies} className="relative flex items-center">
          <input
            type="text"
            placeholder="Search movies (e.g. Batman, Inception)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-900 text-white placeholder-slate-500 pl-4 pr-32 py-3.5 rounded-xl border border-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition text-sm shadow-inner"
          />
          <button 
            type="submit" 
            className="absolute right-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2 rounded-lg text-sm transition shadow-md"
          >
            Search
          </button>
        </form>

        {/* Loading Indicator */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500"></div>
          </div>
        )}

        {/* Empty State / Initial View */}
        {!loading && movies.length === 0 && (
          <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-slate-400 text-sm">
              {searched ? "No movies found. Try searching for something else!" : "Type a movie title above to start exploring."}
            </p>
          </div>
        )}

        {/* Movie Results Grid */}
        {!loading && movies.length > 0 && (
          <div>
            <h2 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-4">
              Found {movies.length} Results
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  isFavorite={favorites.some((f) => f.imdbID === movie.imdbID)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. Favorites Sidebar Drawer UI */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 h-fit sticky top-24 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
          <h2 className="font-bold text-amber-400 text-sm tracking-wide uppercase flex items-center gap-2">
            <span>⭐</span> Favorites
          </h2>
          <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-0.5 rounded-full font-mono">
            {favorites.length}
          </span>
        </div>

        {favorites.length === 0 ? (
          <p className="text-slate-500 text-xs text-center py-6">
            Your collection is empty. Click the heart on any card to add it here.
          </p>
        ) : (
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            {favorites.map((fav) => (
              <div 
                key={fav.imdbID} 
                className="flex items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-lg border border-slate-800/50 hover:border-slate-700 transition"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={fav.Poster !== "N/A" ? fav.Poster : "https://via.placeholder.com/40"} 
                    alt={fav.Title} 
                    className="w-10 h-12 object-cover rounded shadow-sm shrink-0" 
                  />
                  <div className="truncate">
                    <p className="text-xs font-semibold text-slate-200 truncate">{fav.Title}</p>
                    <p className="text-[10px] text-slate-500">{fav.Year}</p>
                  </div>
                </div>
                <button 
                  onClick={() => toggleFavorite(fav)}
                  className="text-slate-500 hover:text-red-400 p-1.5 transition text-xs font-bold"
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}