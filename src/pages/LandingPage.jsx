import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";
import TestimonialSection from "../components/TestimonialSection";
import CTABanner from "../components/CTABanner";

// LandingPage puts all the components together
// this is the home page users see first
function LandingPage() {
  // i put the features in an array so i can loop through them with .map()
  const features = [
    {
      id: 1,
      icon: "📖",
      title: "Structured Learning",
      description:
        "Follow a clear step-by-step path designed by expert developers. No confusion, just progress.",
    },
    {
      id: 2,
      icon: "💻",
      title: "Hands-On Projects",
      description:
        "Build real projects as you learn. Your portfolio grows while you study.",
    },
    {
      id: 3,
      icon: "🏆",
      title: "Earn Certificates",
      description:
        "Complete courses and earn certificates you can share on LinkedIn or your resume.",
    },
    {
      id: 4,
      icon: "👥",
      title: "Community Support",
      description:
        "Join a community of learners. Ask questions, share progress, and help others.",
    },
  ];

  return (
    <div>
      {/* Hero section at the top */}
      <HeroSection
        title="Learn to Code with SkillPath 🚀"
        subtitle="Structured courses, hands-on projects, and a supportive community — everything you need to become a developer."
        buttonText="Start Learning Free"
        buttonLink="/contact"
      />

      {/* Features section */}
      <section style={styles.featuresSection}>
        <h2 style={styles.sectionTitle}>Why Choose SkillPath? ✨</h2>
        <p style={styles.sectionSubtitle}>
          We built the learning platform we wish we had when starting out.
        </p>

        {/* mapping through the features array to create FeatureCards */}
        <div style={styles.cardsGrid}>
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>

      {/* Testimonials from users */}
      <TestimonialSection />

      {/* Call to action at the bottom */}
      <CTABanner />
    </div>
  );
}

const styles = {
  featuresSection: {
    padding: "70px 20px",
    textAlign: "center",
    backgroundColor: "#fafafa",
  },
  sectionTitle: {
    fontSize: "34px",
    fontWeight: "800",
    color: "#1e1b4b",
    marginBottom: "12px",
  },
  sectionSubtitle: {
    color: "#6b7280",
    fontSize: "16px",
    marginBottom: "48px",
  },
  cardsGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "24px",
    justifyContent: "center",
    maxWidth: "1100px",
    margin: "0 auto",
  },
};

export default LandingPage;
