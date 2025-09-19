import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});



export const fetchUsers = () => API.get("/users");
export const fetchAlbums = () => API.get("/albums");
// To fetch albums for a specific user, uncomment the line below and provide a userId
// export const fetchAlbums = (userId) => API.get("/albums/?userId=" + userId)
export const fetchPhotos = () => API.get("/photos");
