import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { fetchAlbums } from "../api";

const Albums = () => {
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    fetchAlbums().then((res) => setAlbums(res.data));
  }, []);

  return (
    <div className="app-bg">
      <Navbar />
      <div className="card card-center">
        <h2 className="title-primary" style={{ marginBottom: "16px" }}>Albums</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {albums.slice(0, 10).map((album) => (
            <li key={album.id} className="card" style={{ marginBottom: "12px", padding: "16px" }}>
              <div style={{ fontWeight: 600, color: "#334155" }}>{album.title}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Albums;
