import { useState } from "react";

// ContactPage has a form where users can send us a message
// i'm using useState to control all the input fields
function ContactPage() {

  // one state object to hold all form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // this state stores any error message to show the user
  const [errorMsg, setErrorMsg] = useState("");

  // this state controls whether to show the success message
  const [submitted, setSubmitted] = useState(false);

  // handleChange updates the right field when the user types
  // i'm using the input's name attribute to know which field to update
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({
      ...formData,   // keep all the other fields the same
      [name]: value, // only update the field that changed
    });
  }

  // handleSubmit runs when the user clicks the submit button
  function handleSubmit(event) {
    event.preventDefault(); // prevent the page from refreshing!

    // basic validation - check that all fields are filled in
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setErrorMsg("⚠️ Please fill in all fields before submitting.");
      return; // stop here if validation fails
    }

    // simple email format check
    if (!formData.email.includes("@")) {
      setErrorMsg("⚠️ Please enter a valid email address.");
      return;
    }

    // if we get here, everything looks good!
    setErrorMsg("");     // clear any error
    setSubmitted(true);  // show the success message
  }

  // if the form was submitted, show a thank you message instead of the form
  if (submitted) {
    return (
      <div style={styles.page}>
        <div style={styles.successBox}>
          <div style={styles.successIcon}>✅</div>
          <h2 style={styles.successTitle}>Message Sent!</h2>
          <p style={styles.successText}>
            Thanks, <strong>{formData.name}</strong>! We received your message
            and will reply to <strong>{formData.email}</strong> as soon as
            possible. Usually within 24 hours.
          </p>
          <button
            style={styles.resetBtn}
            onClick={() => {
              // reset everything so the user can send another message
              setSubmitted(false);
              setFormData({ name: "", email: "", subject: "", message: "" });
            }}
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  // show the contact form
  return (
    <div style={styles.page}>

      {/* Page header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Contact Us 📬</h1>
        <p style={styles.headerSubtitle}>
          Got a question? We'd love to hear from you!
        </p>
      </div>

      <div style={styles.container}>
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Send Us a Message</h2>

          {/* show error message if there is one - conditional rendering */}
          {errorMsg && (
            <div style={styles.errorBox}>
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Name field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label} htmlFor="name">
                Full Name *
              </label>
              <input
                style={styles.input}
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            {/* Email field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label} htmlFor="email">
                Email Address *
              </label>
              <input
                style={styles.input}
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Subject field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label} htmlFor="subject">
                Subject *
              </label>
              <input
                style={styles.input}
                type="text"
                id="subject"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            {/* Message field - using textarea for longer text */}
            <div style={styles.fieldGroup}>
              <label style={styles.label} htmlFor="message">
                Message *
              </label>
              <textarea
                style={styles.textarea}
                id="message"
                name="message"
                placeholder="Write your message here..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" style={styles.submitBtn}>
              Send Message 🚀
            </button>
          </form>
        </div>

        {/* Contact info on the side */}
        <div style={styles.infoCard}>
          <h3 style={styles.infoTitle}>Other Ways to Reach Us</h3>
          <div style={styles.infoItem}>
            <span>📧</span>
            <span>hello@skillpath.dev</span>
          </div>
          <div style={styles.infoItem}>
            <span>🐦</span>
            <span>@skillpathdev</span>
          </div>
          <div style={styles.infoItem}>
            <span>🕐</span>
            <span>Mon–Fri, 9am–6pm IST</span>
          </div>
          <div style={styles.infoItem}>
            <span>📍</span>
            <span>UttarPradesh, India</span>
          </div>
          <hr style={styles.divider} />
          <p style={styles.infoNote}>
            We try to reply within 24 hours on weekdays. For urgent issues,
            reach out on Twitter for a faster response!
          </p>
        </div>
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
    margin: "0 0 12px",
  },
  headerSubtitle: {
    fontSize: "18px",
    color: "#e0e7ff",
    margin: 0,
  },
  container: {
    maxWidth: "1000px",
    margin: "50px auto",
    padding: "0 20px",
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
    alignItems: "flex-start",
  },
  formCard: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "36px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    flex: "2 1 400px",
  },
  formTitle: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1e1b4b",
    marginBottom: "24px",
  },
  errorBox: {
    backgroundColor: "#fef2f2",
    border: "1px solid #fca5a5",
    color: "#b91c1c",
    padding: "12px 16px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "14px",
  },
  fieldGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
    marginBottom: "6px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "15px",
    color: "#111827",
    outline: "none",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "15px",
    color: "#111827",
    resize: "vertical",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },
  submitBtn: {
    backgroundColor: "#4f46e5",
    color: "white",
    padding: "14px 28px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    width: "100%",
    marginTop: "6px",
  },
  infoCard: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "30px 24px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    flex: "1 1 220px",
  },
  infoTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1e1b4b",
    marginBottom: "20px",
  },
  infoItem: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    marginBottom: "14px",
    fontSize: "15px",
    color: "#374151",
  },
  divider: {
    border: "none",
    borderTop: "1px solid #e5e7eb",
    margin: "20px 0",
  },
  infoNote: {
    fontSize: "14px",
    color: "#6b7280",
    lineHeight: 1.6,
  },
  // success screen styles
  successBox: {
    maxWidth: "500px",
    margin: "100px auto",
    textAlign: "center",
    backgroundColor: "white",
    padding: "50px 36px",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  },
  successIcon: {
    fontSize: "60px",
    marginBottom: "20px",
  },
  successTitle: {
    fontSize: "30px",
    fontWeight: "800",
    color: "#1e1b4b",
    marginBottom: "16px",
  },
  successText: {
    fontSize: "16px",
    color: "#6b7280",
    lineHeight: 1.7,
    marginBottom: "30px",
  },
  resetBtn: {
    backgroundColor: "#4f46e5",
    color: "white",
    padding: "12px 28px",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default ContactPage;
