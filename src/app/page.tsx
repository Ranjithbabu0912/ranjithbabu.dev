"use client";

import { useState, useEffect } from "react";
import Preloader from "@/components/ui/Preloader";
import Hero from "@/components/sections/Hero";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [pageLoaded, setPageLoaded] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    if (!revealed) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";

      // Force Lenis/ScrollTrigger to recalculate dimensions
      setTimeout(() => {
        window.dispatchEvent(new Event("resize"));
      }, 100);
    }
  }, [revealed]);

  useEffect(() => {
    let cancelled = false;

    const waitForWindowLoad =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener("load", () => resolve(), { once: true });
          });

    const waitForImages = Promise.all(
      Array.from(document.images)
        .filter((img) => img.loading !== "lazy")
        .map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener("load", () => resolve(), { once: true });
                img.addEventListener("error", () => resolve(), { once: true });
              })
        )
    );

    Promise.all([document.fonts.ready, waitForImages, waitForWindowLoad]).then(
      () => {
        if (!cancelled) setPageLoaded(true);
      }
    );

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* Preloader */}
      {showPreloader && (
        <Preloader
          isPageLoaded={pageLoaded}
          onReveal={() => setRevealed(true)}
          onComplete={() => setShowPreloader(false)}
        />
      )}

      {/* Background */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(190,242,100,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(190,242,100,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            animation: "gridMove 20s linear infinite",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div
          className={revealed ? "opacity-100" : "opacity-0 pointer-events-none"}
          style={{
            transitionProperty: "opacity",
            transitionDuration: "1200ms",
            transitionTimingFunction: "ease",
          }}
        >
          <Navbar />
        </div>
        <div
          className={revealed ? "opacity-100" : "opacity-0 pointer-events-none"}
          style={{
            transform: revealed ? "scale(1)" : "scale(1.06)",
            transformOrigin: "50% 50vh",
            transitionProperty: "opacity, transform",
            transitionDuration: "1200ms, 1500ms",
            transitionTimingFunction: "ease, cubic-bezier(0.2, 0.7, 0.2, 1)",
          }}
        >
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </div>
      </div>

      <style jsx>{`
        @keyframes gridMove {
          from {
            transform: translate(0, 0);
          }
          to {
            transform: translate(50px, 50px);
          }
        }
      `}</style>
    </main>
  );
}
