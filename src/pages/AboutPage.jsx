// AboutPage introduces SkillPath, its purpose, and key features
function AboutPage() {
  // putting key features in an array so i can map over them
  const keyFeatures = [
    { icon: "🎯", text: "Self-paced courses for all skill levels" },
    { icon: "🧑‍💻", text: "Real-world coding projects you can show employers" },
    { icon: "📊", text: "Progress tracking to keep you on schedule" },
    { icon: "🌐", text: "Topics from HTML/CSS to React and Node.js" },
    { icon: "🆓", text: "Free to start — no credit card needed" },
    { icon: "📱", text: "Learn on any device, anytime" },
  ];

  return (
    <div style={styles.page}>

      {/* Page Header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>About SkillPath 📚</h1>
        <p style={styles.headerSubtitle}>
          We're on a mission to make quality tech education accessible to everyone.
        </p>
      </div>

      {/* Main content area */}
      <div style={styles.container}>

        {/* Our story section */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Story</h2>
          <p style={styles.text}>
            SkillPath was started in 2023 by a group of developers who struggled
            to learn coding on their own. They found that most resources were either
            too expensive, too confusing, or lacked proper structure.
          </p>
          <p style={styles.text}>
            So they decided to build something better — a learning platform that
            feels like having a mentor guide you step by step, without the
            expensive price tag.
          </p>
        </section>

        {/* Mission section */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Mission 🌟</h2>
          <div style={styles.missionBox}>
            <p style={styles.missionText}>
              "To give every aspiring developer the tools, guidance, and community
              they need to build a successful career in tech — regardless of their
              background or budget."
            </p>
          </div>
        </section>

        {/* Key features section */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>What You Get with SkillPath</h2>
          <div style={styles.featuresGrid}>
            {/* mapping over the keyFeatures array */}
            {keyFeatures.map((feature, index) => (
              <div key={index} style={styles.featureItem}>
                <span style={styles.featureIcon}>{feature.icon}</span>
                <span style={styles.featureText}>{feature.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Team section */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Who We Are 👋</h2>
          <p style={styles.text}>
            We're a small but passionate team of developers, designers, and
            educators. We all come from different backgrounds but share one goal:
            helping people learn to code and change their lives.
          </p>
          <p style={styles.text}>
            Our team is fully remote, spread across India and beyond. We eat,
            sleep, and dream about making learning better. 😄
          </p>
        </section>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
  },
  header: {
    backgroundColor: "#4f46e5",
    color: "white",
    padding: "70px 20px",
    textAlign: "center",
  },
  headerTitle: {
    fontSize: "42px",
    fontWeight: "800",
    margin: "0 0 14px",
  },
  headerSubtitle: {
    fontSize: "18px",
    color: "#e0e7ff",
    margin: 0,
  },
  container: {
    maxWidth: "820px",
    margin: "0 auto",
    padding: "50px 20px",
  },
  section: {
    marginBottom: "50px",
  },
  sectionTitle: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#1e1b4b",
    marginBottom: "16px",
    borderBottom: "3px solid #4f46e5",
    paddingBottom: "8px",
    display: "inline-block",
  },
  text: {
    fontSize: "16px",
    color: "#374151",
    lineHeight: 1.8,
    marginBottom: "12px",
  },
  missionBox: {
    backgroundColor: "#ede9fe",
    borderLeft: "5px solid #4f46e5",
    borderRadius: "8px",
    padding: "24px",
  },
  missionText: {
    fontSize: "18px",
    color: "#3730a3",
    fontStyle: "italic",
    lineHeight: 1.7,
    margin: 0,
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "16px",
    marginTop: "16px",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    backgroundColor: "white",
    padding: "16px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
  },
  featureIcon: {
    fontSize: "24px",
  },
  featureText: {
    fontSize: "15px",
    color: "#374151",
  },
};

export default AboutPage;
