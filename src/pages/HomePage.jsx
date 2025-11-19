import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Mzanga Movies</h1>
      <p style={styles.subtitle}>Your home of cinematic magic</p>

      <Link to="/movies">
        <button style={styles.button}>View Movies</button>
      </Link>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    paddingTop: "120px",
  },
  title: {
    fontSize: "50px",
    fontWeight: "800",
    color: "#4fa3ff",
  },
  subtitle: {
    fontSize: "20px",
    opacity: 0.8,
    marginTop: "10px",
  },
  button: {
    marginTop: "40px",
    padding: "14px 28px",
    backgroundColor: "#4fa3ff",
    border: "none",
    borderRadius: "10px",
    fontSize: "20px",
    fontWeight: "600",
    color: "white",
    transition: "0.3s",
  },
};

export default HomePage;
