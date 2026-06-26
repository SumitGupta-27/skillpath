// TestimonialSection shows what users say about SkillPath
// Each testimonial is its own little card with a quote, name, and role
function TestimonialSection() {
  // putting testimonial data in an array so it's easy to map over
  const testimonials = [
    {
      id: 1,
      quote:
        "SkillPath helped me land my first developer job! The structured learning path made everything so clear.",
      name: "Aisha Kapoor",
      role: "Frontend Developer",
    },
    {
      id: 2,
      quote:
        "I went from zero coding knowledge to building full-stack apps in 6 months. SkillPath is amazing!",
      name: "Rohit Sharma",
      role: "Student",
    },
    {
      id: 3,
      quote:
        "The courses are super easy to follow. I love how they break down complex topics into small steps.",
      name: "Priya Mehta",
      role: "Software Engineer",
    },
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>What Our Learners Say 💬</h2>
      <p style={styles.subheading}>
        Real people, real results. Here's what our community thinks.
      </p>

      <div style={styles.grid}>
        {/* I'm using .map() to create a card for each testimonial */}
        {testimonials.map((item) => (
          <div key={item.id} style={styles.card}>
            <p style={styles.quote}>"{item.quote}"</p>
            <div style={styles.author}>
              <span style={styles.name}>{item.name}</span>
              <span style={styles.role}>{item.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "70px 20px",
    backgroundColor: "#f5f3ff",
    textAlign: "center",
  },
  heading: {
    fontSize: "34px",
    fontWeight: "800",
    color: "#1e1b4b",
    marginBottom: "12px",
  },
  subheading: {
    color: "#6b7280",
    fontSize: "16px",
    marginBottom: "48px",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "24px",
    justifyContent: "center",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "28px 24px",
    flex: "1 1 280px",
    maxWidth: "320px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
    textAlign: "left",
    borderLeft: "4px solid #4f46e5",
  },
  quote: {
    fontSize: "15px",
    color: "#374151",
    lineHeight: 1.7,
    fontStyle: "italic",
    marginBottom: "16px",
  },
  author: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  name: {
    fontWeight: "700",
    color: "#1e1b4b",
    fontSize: "15px",
  },
  role: {
    color: "#9ca3af",
    fontSize: "13px",
  },
};

export default TestimonialSection;
