"use client";

import HomePage from "./components/HomePage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LenisScroll from "./components/LenisScroll";

export default function App() {
    return (
        <>
            <LenisScroll />
            <Navbar />
            <HomePage />
            <Footer />
        </>
    );
}