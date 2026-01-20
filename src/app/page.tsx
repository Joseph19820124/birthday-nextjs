"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Memories from "@/components/Memories";
import Messages from "@/components/Messages";
import Surprise from "@/components/Surprise";
import Future from "@/components/Future";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out",
      once: true,
      offset: 50,
    });

    // Console Easter Egg
    console.log(
      "%c💕 Happy Birthday, 小文! 💕",
      "font-size: 24px; color: #FF9EC1; font-weight: bold;"
    );
    console.log(
      "%cMade with love by Joseph",
      "font-size: 14px; color: #D4A5A5;"
    );
  }, []);

  return (
    <main>
      <Navigation />
      <Hero />
      <Memories />
      <Messages />
      <Surprise />
      <Future />
      <Footer />
    </main>
  );
}
