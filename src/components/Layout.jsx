import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Ticker from "./Ticker";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f2ec]">
      <Ticker />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}