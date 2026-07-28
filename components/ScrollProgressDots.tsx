"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "首页" },
  { id: "about", label: "关于" },
  { id: "works", label: "作品" },
  { id: "contact", label: "联系" }
];

export function ScrollProgressDots() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const updateActiveSection = () => {
      const current = sections
        .map((section) => {
          const element = document.getElementById(section.id);
          return {
            id: section.id,
            top: element ? Math.abs(element.getBoundingClientRect().top - 120) : Number.POSITIVE_INFINITY
          };
        })
        .sort((a, b) => a.top - b.top)[0];

      if (current) {
        setActive(current.id);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <nav className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex" aria-label="Page progress">
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          aria-label={section.label}
          className={`size-3 rounded-full border border-hot transition duration-300 ${
            active === section.id ? "scale-125 bg-hot shadow-[0_0_18px_rgba(255,22,143,0.9)]" : "bg-transparent"
          }`}
        />
      ))}
    </nav>
  );
}
