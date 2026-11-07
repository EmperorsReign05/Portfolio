"use client";

import Navbar from "@/components/NavBar";
import Hero from "@/components/Hero";
import BentoShowcase from "@/components/BentoShowcase";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import TechStack from "@/components/TechStack";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto mt-16 mb-8 w-[calc(100%-1rem)] max-w-6xl overflow-hidden rounded-3xl border-2 border-black/15 bg-white/25 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-[2px] dark:border-white/15 dark:bg-black/35 dark:shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:w-[calc(100%-3rem)] lg:mt-24">
        <Hero />
        <TechStack />
        <Skills />
        <Projects />
        <BentoShowcase />
        <About />
        <Contact />
      </main>
    </>
  );
}