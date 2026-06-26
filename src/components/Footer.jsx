import { Link } from "react-router-dom";

// Footer shows on every page - kept simple with nav links and a copyright line
function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <p style={styles.brand}>📚 SkillPath</p>
        <p style={styles.tagline}>Learn. Grow. Succeed.</p>

        {/* navigation links inside footer */}
        <ul style={styles.links}>
          <li>
            <Link to="/" style={styles.link}>Home</Link>
          </li>
          <li>
            <Link to="/about" style={styles.link}>About</Link>
          </li>
          <li>
            <Link to="/contact" style={styles.link}>Contact</Link>
          </li>
        </ul>

        <p style={styles.copy}>© 2025 SkillPath. All rights reserved.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#1e1b4b",
    color: "white",
    padding: "40px 20px",
    marginTop: "60px",
    textAlign: "center",
  },
  inner: {
    maxWidth: "700px",
    margin: "0 auto",
  },
  brand: {
    fontSize: "22px",
    fontWeight: "bold",
    margin: "0 0 6px",
  },
  tagline: {
    color: "#a5b4fc",
    fontSize: "14px",
    marginBottom: "20px",
  },
  links: {
    listStyle: "none",
    display: "flex",
    justifyContent: "center",
    gap: "24px",
    padding: 0,
    marginBottom: "20px",
  },
  link: {
    color: "#c7d2fe",
    textDecoration: "none",
    fontSize: "15px",
  },
  copy: {
    color: "#6b7280",
    fontSize: "13px",
    margin: 0,
  },
};

export default Footer;
