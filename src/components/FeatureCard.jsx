// FeatureCard is a reusable card that shows an icon, title, and description
// I'm using props so each card can show different content
function FeatureCard({ icon, title, description }) {
  return (
    <div style={styles.card}>
      <div style={styles.icon}>{icon}</div>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.description}>{description}</p>
    </div>
  );
}

// default props as a fallback
FeatureCard.defaultProps = {
  icon: "⭐",
  title: "Feature",
  description: "This is a cool feature of SkillPath.",
};

const styles = {
  card: {
    backgroundColor: "white",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "30px 24px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    flex: "1 1 250px",    // flex grow/shrink so cards wrap nicely
    maxWidth: "320px",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  icon: {
    fontSize: "40px",
    marginBottom: "16px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#1e1b4b",
    marginBottom: "10px",
  },
  description: {
    fontSize: "15px",
    color: "#6b7280",
    lineHeight: 1.6,
    margin: 0,
  },
};

export default FeatureCard;
