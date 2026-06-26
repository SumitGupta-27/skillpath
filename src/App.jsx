import { BrowserRouter, Routes, Route } from "react-router-dom";

// importing all my pages
import LandingPage from "./pages/LandingPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

// importing shared layout components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// App.jsx is the main component that sets up routing
// BrowserRouter wraps everything so React Router can work
// Routes holds all the Route definitions
function App() {
  return (
    <BrowserRouter>
      {/* Navbar appears on every page */}
      <Navbar />

      {/* Routes decides which page to show based on the URL */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* the * route catches any URL that didn't match above */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {/* Footer also appears on every page */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
