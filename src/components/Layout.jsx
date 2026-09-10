import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Ticker from "./Ticker";
import BgDecor from "./BgDecor";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f2ec] relative overflow-hidden">
      {/* Page-wide subtle flowing lines behind everything */}
      <div className="absolute inset-0 pointer-events-none">
        <BgDecor variant="light" intensity={0.35} />
      </div>
      <div className="relative flex flex-col min-h-screen">
        <Ticker />
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}