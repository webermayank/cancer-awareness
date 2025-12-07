import React from "react";

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="container header-inner">
                <div className="logo">
                    🎗️ <span>Cancer Awareness &amp; Support</span>
                </div>
                <nav className="nav">
                    <a href="#top">Home</a>
                    <a href="#about">About</a>
                    <a href="#quotes">Hope Quotes</a>
                    <a href="#contact">Contact</a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
