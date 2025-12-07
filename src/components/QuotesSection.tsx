import React, { useEffect, useState } from "react";

interface Quote {
    quote: string;
    author: string;
}

const fallbackQuotes: Quote[] = [
    { quote: "You are stronger than you think.", author: "Unknown" },
    { quote: "Cancer is a word, not a sentence.", author: "John Diamond" },
    {
        quote:
            "Sometimes you don’t know your own strength until you’re faced with your greatest weakness.",
        author: "Susan Gale",
    },
    { quote: "Hope is the only thing stronger than fear.", author: "Unknown" },
];

const QuotesSection: React.FC = () => {
    const [quote, setQuote] = useState<Quote | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [source, setSource] = useState<"live" | "offline" | "">("");

    // 🔑 Get API key from Vite env
    const API_KEY = import.meta.env.VITE_NINJA_API_KEY;

    const setRandomFallback = () => {
        const random =
            fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
        setQuote(random);
        setSource("offline");
    };

    const fetchQuote = async () => {
        try {
            setLoading(true);
            setError("");

            if (!API_KEY) {
                throw new Error("API Key is missing");
            }

            // 🔁 Randomize category a bit for variety
            const categories = ["success", "inspirational", "life", "courage"];
            const randomCategory =
                categories[Math.floor(Math.random() * categories.length)];

            // ❌ Avoid caching by appending a timestamp parameter
            const url = `https://api.api-ninjas.com/v2/quotes?category=${randomCategory}&limit=10&ts=${Date.now()}`;

            const response = await fetch(url, {
                headers: {
                    "X-Api-Key": API_KEY,
                },
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            const data = await response.json();
            console.log("API Ninjas Quote data:", data);

            if (!Array.isArray(data) || data.length === 0) {
                throw new Error("Empty API response");
            }

            // 🎯 Pick a random quote from the array
            const randomItem = data[Math.floor(Math.random() * data.length)];

            if (!randomItem.quote || !randomItem.author) {
                throw new Error("Invalid API response structure");
            }

            setQuote({
                quote: randomItem.quote,
                author: randomItem.author,
            });
            setSource("live");
        } catch (err) {
            console.error("Quote fetch failed:", err);
            setError(
                "Live quote unavailable. Showing offline inspiration instead."
            );
            setRandomFallback();
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuote();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <section id="quotes" className="section section-dark">
            <div className="container">
                <h2>Real-Time Inspiration</h2>
                <p className="section-subtitle">
                    A little bit of hope, powered by API Ninjas & offline quotes.
                </p>

                <div className="quote-card">
                    {loading && <p>Loading quote...</p>}

                    {!loading && quote && (
                        <>
                            <p className="quote-text">“{quote.quote}”</p>
                            <p className="quote-author">— {quote.author}</p>
                            {source && (
                                <p
                                    style={{
                                        marginTop: "0.5rem",
                                        fontSize: "0.8rem",
                                        opacity: 0.7,
                                    }}
                                >
                                    Source: {source === "live" ? "Live (API Ninjas)" : "Offline"}
                                </p>
                            )}
                        </>
                    )}

                    {!loading && !quote && !error && (
                        <p className="error-text">
                            No quote available right now. Please try again.
                        </p>
                    )}

                    {error && (
                        <p className="error-text" style={{ marginTop: "0.75rem" }}>
                            {error}
                        </p>
                    )}
                </div>

                <button
                    className="btn-outline"
                    onClick={fetchQuote}
                    disabled={loading}
                >
                    {loading ? "Fetching..." : "Get New Quote"}
                </button>
            </div>
        </section>
    );
};

export default QuotesSection;
