import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import QuotesSection from "./components/QuotesSection";
import ContactForm from "./components/ContactForm";

const App: React.FC = () => {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />

        {/* About section with image */}
        <section id="about" className="section section-light">
          <div className="container about-layout">
            <div className="about-text">
              <h2>Why Cancer Awareness Matters</h2>
              <p>
                Early detection, access to information, and emotional support
                can save lives. This space is dedicated to spreading awareness,
                sharing strength, and reminding you that no one fights alone.
              </p>
              <p>
                Even the smallest act of kindness — a message, a conversation,
                a check-in — can make a huge difference for someone facing
                cancer.
              </p>
            </div>
            <div className="about-image-wrapper">
              <img
                src="https://images.pexels.com/photos/5863407/pexels-photo-5863407.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="People holding hands in support"
                className="about-image"
              />
            </div>
          </div>
        </section>

        {/* New: Ways you can help */}
        <section className="section section-gradient">
          <div className="container">
            <h2>Ways You Can Help</h2>
            <p className="section-subtitle">
              Small actions can bring big comfort to those affected by cancer.
            </p>
            <div className="cards-grid">
              <div className="info-card">
                <div className="info-icon">💬</div>
                <h3>Listen &amp; Support</h3>
                <p>
                  A kind message or a patient ear can ease someone&apos;s
                  burden. Let them know they&apos;re not alone.
                </p>
              </div>
              <div className="info-card">
                <div className="info-icon">🎗️</div>
                <h3>Spread Awareness</h3>
                <p>
                  Share verified information about screenings, early signs, and
                  support hotlines in your community.
                </p>
              </div>
              <div className="info-card">
                <div className="info-icon">🤝</div>
                <h3>Volunteer &amp; Donate</h3>
                <p>
                  Support local cancer organizations, hospitals, or support
                  groups through time, funds, or resources.
                </p>
              </div>
            </div>
          </div>
        </section>

        <QuotesSection />

        <section id="contact" className="section section-light">
          <div className="container">
            <h2>Reach Out to Us</h2>
            <p>
              Whether you&apos;re a patient, survivor, caregiver, or supporter,
              you can share your thoughts, questions, or encouragement through
              this form.
            </p>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>© {new Date().getFullYear()} Cancer Awareness &amp; Support</p>
          <p className="footer-small">
            This is a demo awareness website. For medical advice, please consult
            a healthcare professional.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
