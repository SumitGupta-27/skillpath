import { Link } from "react-router-dom";

// HeroSection is the big banner at the top of the landing page
// it takes a title, subtitle, and button text as props so we can reuse it
function HeroSection({ title, subtitle, buttonText, buttonLink }) {
  return (
    <section style={styles.hero}>
      <div style={styles.content}>
        <h1 style={styles.title}>{title}</h1>
        <p style={styles.subtitle}>{subtitle}</p>
        <Link to={buttonLink} style={styles.button}>
          {buttonText}
        </Link>
      </div>
    </section>
  );
}

// default props just in case someone uses the component without passing values
HeroSection.defaultProps = {
  title: "Welcome to SkillPath 🚀",
  subtitle: "Your journey to becoming a better developer starts here.",
  buttonText: "Get Started",
  buttonLink: "/about",
};

const styles = {
  hero: {
    background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    color: "white",
    padding: "100px 20px",
    textAlign: "center",
  },
  content: {
    maxWidth: "700px",
    margin: "0 auto",
  },
  title: {
    fontSize: "48px",
    fontWeight: "800",
    marginBottom: "20px",
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: "20px",
    marginBottom: "36px",
    color: "#e0e7ff",
    lineHeight: 1.6,
  },
  button: {
    display: "inline-block",
    backgroundColor: "white",
    color: "#4f46e5",
    padding: "14px 32px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "700",
    fontSize: "17px",
    transition: "transform 0.2s",
  },
};

export default HeroSection;
