import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Albums from "./pages/Albums";
import Photos from "./pages/Photos";
import PrivateRoute from "./PrivateRoute";

const App = () => (
  <Router>
    <Routes>
      {/* 👇 use index instead of path="/" */}
      <Route index element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
      <Route path="/users" element={<PrivateRoute><Users /></PrivateRoute>} />
      <Route path="/albums" element={<PrivateRoute><Albums /></PrivateRoute>} />
      <Route path="/photos" element={<PrivateRoute><Photos /></PrivateRoute>} />
    </Routes>
  </Router>
);

export default App;