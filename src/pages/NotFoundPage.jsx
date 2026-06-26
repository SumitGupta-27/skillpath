import { Link } from "react-router-dom";

// NotFoundPage shows up when someone visits a URL that doesn't exist
// it's also called a 404 page (404 = page not found)
function NotFoundPage() {
  return (
    <div style={styles.page}>
      <div style={styles.content}>
        {/* big 404 number */}
        <div style={styles.number}>404</div>

        <h1 style={styles.title}>Oops! Page Not Found 😅</h1>
        <p style={styles.text}>
          Looks like you took a wrong turn. The page you're looking for
          doesn't exist or may have been moved.
        </p>

        {/* link to go back home */}
        <Link to="/" style={styles.homeBtn}>
          🏠 Go Back Home
        </Link>

        {/* helpful links */}
        <p style={styles.helpText}>Or check out one of these pages:</p>
        <div style={styles.links}>
          <Link to="/about" style={styles.link}>About SkillPath</Link>
          <Link to="/contact" style={styles.link}>Contact Us</Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "80vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f9fafb",
    padding: "40px 20px",
  },
  content: {
    textAlign: "center",
    maxWidth: "500px",
  },
  number: {
    fontSize: "120px",
    fontWeight: "900",
    color: "#4f46e5",
    lineHeight: 1,
    marginBottom: "16px",
    // the shadow gives it a cool depth effect
    textShadow: "4px 4px 0px #c7d2fe",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1e1b4b",
    marginBottom: "14px",
  },
  text: {
    fontSize: "16px",
    color: "#6b7280",
    lineHeight: 1.7,
    marginBottom: "30px",
  },
  homeBtn: {
    display: "inline-block",
    backgroundColor: "#4f46e5",
    color: "white",
    padding: "14px 30px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "700",
    fontSize: "16px",
    marginBottom: "30px",
  },
  helpText: {
    fontSize: "15px",
    color: "#9ca3af",
    marginBottom: "12px",
  },
  links: {
    display: "flex",
    gap: "24px",
    justifyContent: "center",
  },
  link: {
    color: "#4f46e5",
    textDecoration: "underline",
    fontSize: "15px",
    fontWeight: "500",
  },
};

export default NotFoundPage;
