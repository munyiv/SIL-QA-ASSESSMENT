import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { fetchPhotos } from "../api";
import placeholder_image from "../assets/placeholder_image.svg";

const Photos = () => {
    const [photos, setPhotos] = useState([]);
    const [search, setSearch] = useState("");
    const [filteredPhotos, setFilteredPhotos] = useState([]);

    useEffect(() => {
        fetchPhotos().then((res) => {
            const initialPhotos = res.data.slice(0, 20);
            setPhotos(initialPhotos);
            setFilteredPhotos(initialPhotos);
        });
    }, []);

    useEffect(() => {
        setFilteredPhotos(
            photos.filter((photo) =>
                photo.title.toLowerCase().includes(search.toLowerCase())
            )
        );
    }, [search, photos]);

    return (
        <div className="app-bg">
            <Navbar />
            <div className="card card-center">
                <h2 id="photos-title" className="title-primary" style={{ marginBottom: "16px" }}>Photos</h2>
                <input
                    className="input"
                    id="photos-search-input"
                    type="text"
                    placeholder="Search photos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ marginBottom: "16px" }}
                />
                <div id="photos-grid" className="grid-photos">
                    {filteredPhotos.map((photo) => (
                        <div key={photo.id} id={`photo-card-${photo.id}`} className="photo-card">
                            <img
                                style={{
                                    backgroundImage: `url(${placeholder_image})`,
                                    backgroundSize: 'cover',
                                    height: '160px',
                                    width: '100%',
                                    borderRadius: '8px'
                                }}
                                id={`photo-img-${photo.id}`}
                                src={photo.thumbnailUrl.replace("via.placeholder.com", "picsum.photos")}
                            />
                            <p id={`photo-title-${photo.id}`} className="text-muted" style={{ marginTop: '8px', fontSize: '0.95rem' }}>{photo.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Photos;
