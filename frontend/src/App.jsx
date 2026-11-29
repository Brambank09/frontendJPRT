import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import News from "./pages/News.jsx";
import NewsDetail from "./pages/NewsDetail.jsx";
import Gallery from "./pages/Gallery.jsx";
import Drivers from "./pages/Drivers.jsx";
import Results from "./pages/Results.jsx";
import Upcoming from "./pages/Upcoming.jsx";
import Admin from "./pages/Admin.jsx";
const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || "/jprt-control-x7k9p";

export default function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path={ADMIN_PATH} element={<Admin />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/results" element={<Results />} />
            <Route path="/upcoming" element={<Upcoming />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}