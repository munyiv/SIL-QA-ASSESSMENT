import React from "react";

const Landing = () => {
    return (
        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Segoe UI, Arial, sans-serif",
            }}
        >
            <div
                style={{
                    background: "#fff",
                    padding: "40px 32px",
                    borderRadius: "16px",
                    boxShadow: "0 8px 32px rgba(60,72,88,0.12)",
                    textAlign: "center",
                    maxWidth: "400px",
                    marginTop: "40px",
                }}
            >
                <h1 style={{ color: "#6366f1", marginBottom: "16px", fontWeight: 700 }}>
                    Welcome to SIL QA Assessment
                </h1>
                <p style={{ color: "#334155", marginBottom: "32px", fontSize: "1.1rem" }}>
                    Explore photos, albums, and more. Start your journey!
                </p>
                <a
                    href="/login"
                    style={{
                        display: "inline-block",
                        padding: "12px 32px",
                        background: "#6366f1",
                        color: "#fff",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: 600,
                        boxShadow: "0 2px 8px rgba(99,102,241,0.12)",
                        transition: "background 0.2s",
                    }}
                    onMouseOver={e => (e.target.style.background = "#4f46e5")}
                    onMouseOut={e => (e.target.style.background = "#6366f1")}
                >
                    Login
                </a>
            </div>
        </div>
    );
};

export default Landing;