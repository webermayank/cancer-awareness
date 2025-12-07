import React, { useState } from "react";

const ContactForm: React.FC = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<"" | "success" | "error">("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Simple front-end validation
        if (!name || !email || !message) {
            setStatus("error");
            setErrorMessage("Please fill in all fields.");
            return;
        }

        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(email)) {
            setStatus("error");
            setErrorMessage("Please enter a valid email address.");
            return;
        }

        // Simulate successful submission
        setStatus("success");
        setErrorMessage("");
        setName("");
        setEmail("");
        setMessage("");
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
                <label htmlFor="name">Name *</label>
                <input
                    id="name"
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div className="form-row">
                <label htmlFor="email">Email *</label>
                <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="form-row">
                <label htmlFor="message">Message *</label>
                <textarea
                    id="message"
                    placeholder="Share your story, question, or support..."
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
            </div>

            {status === "error" && (
                <p className="form-status form-status-error">{errorMessage}</p>
            )}
            {status === "success" && (
                <p className="form-status form-status-success">
                    Thank you for reaching out. Your message has been noted (demo only).
                </p>
            )}

            <button type="submit" className="btn-primary">
                Send Message
            </button>
        </form>
    );
};

export default ContactForm;
