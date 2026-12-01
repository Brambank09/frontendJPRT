import "./App.css";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import News from "./pages/News.jsx";
import NewsDetail from "./pages/NewsDetail.jsx";
import Gallery from "./pages/Gallery.jsx";
import Drivers from "./pages/Drivers.jsx";
import Results from "./pages/Results.jsx";
import Upcoming from "./pages/Upcoming.jsx";
import Admin from "./pages/Admin.jsx";
import Gilakamu from "./pages/Gilakamu.jsx";

const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || "/jprt-control-x7k9p";

function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="border-[3px] border-black bg-white p-10 text-center shadow-[8px_8px_0_0_#0a0a0a]">
        <div className="mono-font text-xs uppercase text-neutral-700">// 404</div>
        <h1 className="display-font text-5xl mt-2">PAGE NOT FOUND</h1>
        <p className="mt-3 text-neutral-700">The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="brut-btn mt-6">BACK TO HOME</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path={ADMIN_PATH} element={<Admin />} />
          <Route path="/gilakamu" element={<Gilakamu />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/results" element={<Results />} />
            <Route path="/upcoming" element={<Upcoming />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
