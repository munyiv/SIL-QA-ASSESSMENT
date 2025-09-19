import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        padding: "12px 16px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 8px 32px rgba(60,72,88,0.12)",
        fontFamily: "Segoe UI, Arial, sans-serif",
        margin: "16px auto",
        maxWidth: "960px",
      }}
    >
      <Link
        id="nav-home"
        to="/home"
        style={{
          color: "#334155",
          textDecoration: "none",
          fontWeight: 600,
          padding: "8px 12px",
          borderRadius: "8px",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => {
          e.target.style.color = "#4f46e5";
          e.target.style.background = "#f1f5f9";
        }}
        onMouseLeave={(e) => {
          e.target.style.color = "#334155";
          e.target.style.background = "transparent";
        }}
      >
        Home
      </Link>
      <Link
        id="nav-users"
        to="/users"
        style={{
          color: "#334155",
          textDecoration: "none",
          fontWeight: 600,
          padding: "8px 12px",
          borderRadius: "8px",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => {
          e.target.style.color = "#4f46e5";
          e.target.style.background = "#f1f5f9";
        }}
        onMouseLeave={(e) => {
          e.target.style.color = "#334155";
          e.target.style.background = "transparent";
        }}
      >
        Users
      </Link>
      <Link
        id="nav-albums"
        to="/albums"
        style={{
          color: "#334155",
          textDecoration: "none",
          fontWeight: 600,
          padding: "8px 12px",
          borderRadius: "8px",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => {
          e.target.style.color = "#4f46e5";
          e.target.style.background = "#f1f5f9";
        }}
        onMouseLeave={(e) => {
          e.target.style.color = "#334155";
          e.target.style.background = "transparent";
        }}
      >
        Albums
      </Link>
      <Link
        id="nav-photos"
        to="/photos"
        style={{
          color: "#334155",
          textDecoration: "none",
          fontWeight: 600,
          padding: "8px 12px",
          borderRadius: "8px",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => {
          e.target.style.color = "#4f46e5";
          e.target.style.background = "#f1f5f9";
        }}
        onMouseLeave={(e) => {
          e.target.style.color = "#334155";
          e.target.style.background = "transparent";
        }}
      >
        Photos
      </Link>
      <button
        id="nav-logout"
        onClick={handleLogout}
        style={{
          marginLeft: "8px",
          padding: "8px 16px",
          background: "#6366f1",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontWeight: 600,
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(99,102,241,0.12)",
          transition: "background 0.2s",
        }}
        onMouseOver={(e) => (e.target.style.background = "#4f46e5")}
        onMouseOut={(e) => (e.target.style.background = "#6366f1")}
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;