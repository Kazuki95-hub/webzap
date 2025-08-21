// src/app/page.tsx
import React from 'react';
import { movies } from '../data/movies';
import MovieCard from '../components/MovieCard';

export default function Home() {
  return (
    <main className="container mx-auto py-8">
      <div className="flex flex-wrap justify-center">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            {...movie}
          />
        ))}
      </div>
    </main>
  );
}
