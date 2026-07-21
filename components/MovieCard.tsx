import React from "react";
import Image from "next/image";

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (movie: Movie) => void;
}

export const MovieCard = ({ movie, isFavorite, onToggleFavorite }: MovieCardProps) => {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <div className="group bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl">
      {/* Movie Image Container */}
      <div className="relative aspect-[2/3] w-full bg-slate-950 overflow-hidden">
        <Image 
          src={hasPoster ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"} 
          alt={movie.Title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition duration-300"
        />
        <span className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur-md text-[10px] uppercase font-bold text-slate-300 px-2 py-0.5 rounded border border-slate-800">
          {movie.Type}
        </span>
      </div>

      {/* Movie Info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-slate-100 text-sm line-clamp-1 group-hover:text-amber-400 transition">
            {movie.Title}
          </h3>
          <p className="text-slate-500 text-xs mt-1">{movie.Year}</p>
        </div>

        {/* Favorite Toggle Button */}
        <button 
          onClick={() => onToggleFavorite(movie)}
          className={`mt-4 w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition ${
            isFavorite 
              ? 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20' 
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
          }`}
        >
          <span>{isFavorite ? "❤️" : "🤍"}</span>
          <span>{isFavorite ? "Favorited" : "Add to Favorites"}</span>
        </button>
      </div>
    </div>
  );
};