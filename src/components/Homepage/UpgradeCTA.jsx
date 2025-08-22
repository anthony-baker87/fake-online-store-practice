import { Link } from "react-router-dom";

const UpgradeCTA = () => {
  return (
    <section style={styles.container}>
      <h2 style={styles.heading}>Upgrade Your Wardrobe Today!</h2>
      <p style={styles.subtext}>
        Discover the latest trends and timeless styles. Find your perfect fit now.
      </p>
      <Link to="/product-catalog" style={styles.button}>
        Shop Now
      </Link>
    </section>
  );
};

const styles = {
  container: {
    textAlign: "center",
    backgroundColor: "#f8f8f8",
    padding: "3rem 1rem",
    borderRadius: 8,
    maxWidth: 600,
    margin: "2rem auto",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "0.5rem",
    color: "#333",
  },
  subtext: {
    fontSize: "1.125rem",
    marginBottom: "1.5rem",
    color: "#666",
  },
  button: {
    display: "inline-block",
    backgroundColor: "#0070f3",
    color: "white",
    padding: "0.75rem 2rem",
    borderRadius: 6,
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "1.125rem",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
};

export default UpgradeCTA;
