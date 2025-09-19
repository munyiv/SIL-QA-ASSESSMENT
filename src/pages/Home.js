import React from "react";
import Navbar from "../components/Navbar";

const Home = () => (
  <div className="app-bg">
    <Navbar />
    <div className="card card-center" style={{ textAlign: "center" }}>
      <h1 className="title-primary">Home</h1>
      <p className="text-muted">Welcome! Navigate to Users, Albums, or Photos.</p>
    </div>
  </div>
);

export default Home;
