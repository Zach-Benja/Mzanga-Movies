import React from "react";
import { moviesData } from "../data/moviesData";
import MovieCard from "../components/MovieCard";

const MoviesPage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Available Movies</h1>

      <div style={styles.grid}>
        {moviesData.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px 30px",
  },
  title: {
    textAlign: "center",
    marginBottom: "35px",
    fontSize: "36px",
    fontWeight: "700",
    color: "#4fa3ff",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "30px",
  },
};

export default MoviesPage;
