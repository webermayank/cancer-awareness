import React from "react";

const Hero: React.FC = () => {
    return (
        <section id="top" className="hero">
            <div className="hero-overlay">
                <div className="container hero-content">
                    <p className="hero-tagline">No one fights alone 🎗️</p>
                    <h1 className="hero-title">Hope, Strength &amp; Support</h1>
                    <p className="hero-subtitle">
                        Raising awareness, standing with fighters, celebrating survivors,
                        and honoring those we&apos;ve lost.
                    </p>
                    <a href="#contact" className="btn-primary hero-cta">
                        Share Your Message
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
