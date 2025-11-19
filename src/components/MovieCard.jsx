import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div style={styles.card}>
      <img src={movie.image} alt={movie.title} style={styles.image} />

      <h3 style={styles.title}>{movie.title}</h3>
      <p style={styles.description}>{movie.description}</p>

      <button style={styles.watchButton}>Watch Trailer</button>
    </div>
  );
};

const styles = {
  card: {
    width: "260px",
    backgroundColor: "#1e2a47",
    borderRadius: "18px",
    padding: "15px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.25)",
    transition: "transform 0.25s",
    color: "white",
  },
  image: {
    width: "100%",
    height: "350px",
    objectFit: "cover",
    borderRadius: "15px",
    marginBottom: "15px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "700",
    marginBottom: "5px",
  },
  description: {
    fontSize: "14px",
    opacity: 0.8,
    marginBottom: "20px",
  },
  watchButton: {
    width: "100%",
    padding: "12px 0",
    backgroundColor: "#4fa3ff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    color: "white",
  },
  hover: {
  transform: "scale(1.05)",
},

};

export default MovieCard;
