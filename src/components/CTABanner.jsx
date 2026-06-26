import { Link } from "react-router-dom";

// CTABanner = Call To Action Banner
// it's the section that encourages users to sign up or take action
function CTABanner() {
  return (
    <section style={styles.banner}>
      <div style={styles.inner}>
        <h2 style={styles.heading}>Ready to Start Learning? 🎯</h2>
        <p style={styles.text}>
          Join thousands of learners who are already improving their skills with
          SkillPath. It's free to get started!
        </p>
        <div style={styles.buttons}>
          <Link to="/contact" style={styles.primaryBtn}>
            Join Now
          </Link>
          <Link to="/about" style={styles.secondaryBtn}>
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}

const styles = {
  banner: {
    background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
    padding: "80px 20px",
    textAlign: "center",
    color: "white",
  },
  inner: {
    maxWidth: "650px",
    margin: "0 auto",
  },
  heading: {
    fontSize: "36px",
    fontWeight: "800",
    marginBottom: "16px",
  },
  text: {
    fontSize: "18px",
    color: "#e0e7ff",
    marginBottom: "36px",
    lineHeight: 1.6,
  },
  buttons: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  primaryBtn: {
    backgroundColor: "white",
    color: "#4f46e5",
    padding: "14px 30px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "700",
    fontSize: "16px",
  },
  secondaryBtn: {
    backgroundColor: "transparent",
    color: "white",
    padding: "14px 30px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "700",
    fontSize: "16px",
    border: "2px solid white",
  },
};

export default CTABanner;
