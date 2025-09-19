import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === "admin" && password === "1234") {
            localStorage.setItem("token", "fake-jwt-token");
            // To ensure the token is unique for each login session and the user id is included
            // localStorage.setItem("token", "fake-jwt-token-1");
            navigate("/home");
        } else {
            alert("Invalid credentials (use admin/1234)");
        }
    };

    return (
        <div className="app-bg centered-container" style={{ paddingTop: "72px", paddingBottom: "72px" }}>
            <div
                className="card card-compact"
                style={{
                    textAlign: "center",
                    maxWidth: "560px",
                    padding: "32px",
                }}
            >
                <h2 id="login-title" className="title-primary" style={{ fontSize: "1.8rem", marginBottom: "8px" }}>Login</h2>
                <p className="text-muted" style={{ marginTop: 0, marginBottom: "20px" }}>Welcome back! Please enter your details.</p>
                <form id="login-form" className="stack-md" onSubmit={handleLogin} style={{ gap: "20px" }}>
                    <input
                        className="input"
                        id="login-username"
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        style={{ height: "48px", fontSize: "16px" }}
                    />
                    <input
                        className="input"
                        id="login-password"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ height: "48px", fontSize: "16px" }}
                    />
                    <button className="btn btn-primary" id="login-button" type="submit" style={{ height: "48px", fontSize: "16px", width: "100%" }}>Login</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
