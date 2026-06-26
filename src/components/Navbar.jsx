import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  // i'm using state to toggle the mobile menu open/closed
  const [menuOpen, setMenuOpen] = useState(false);

  function handleToggle() {
    setMenuOpen(!menuOpen);
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        <Link to="/" style={styles.logo}>
          📚 SkillPath
        </Link>
      </div>

      {/* hamburger button for mobile */}
      <button style={styles.hamburger} onClick={handleToggle}>
        ☰
      </button>

      <ul style={{ ...styles.navLinks, display: menuOpen ? "flex" : undefined }}
        className="nav-links">
        <li>
          <Link to="/" style={styles.link} onClick={() => setMenuOpen(false)}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" style={styles.link} onClick={() => setMenuOpen(false)}>
            About
          </Link>
        </li>
        <li>
          <Link to="/contact" style={styles.link} onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: "#4f46e5",
    padding: "14px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
  },
  brand: {
    fontSize: "22px",
    fontWeight: "bold",
  },
  logo: {
    color: "white",
    textDecoration: "none",
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "24px",
    margin: 0,
    padding: 0,
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
  },
  hamburger: {
    display: "none",
    background: "none",
    border: "none",
    color: "white",
    fontSize: "26px",
    cursor: "pointer",
  },
};

export default Navbar;
