"use client";

import { useCallback, useEffect, useState } from "react";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Skills from "./sections/Skills";
import Story from "./sections/Story";
import Works from "./sections/Works";
import Loader from "./ui/Loader";
import Nav from "./ui/Nav";

export default function Home() {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    // Revela os blocos conforme entram na tela.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Loader onReady={onReady} />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Story />
        <Works />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
