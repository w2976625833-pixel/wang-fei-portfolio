"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeroShowcase } from "@/components/HeroShowcase";

const socialLinks = [
  { label: "Behance" },
  { label: "Dribbble" },
  { label: "Instagram" }
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden pt-16">
      <div className="noise" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_52%,rgba(255,22,143,0.28),transparent_34rem)]" />
      <div className="absolute right-[4%] top-[18%] hidden aspect-square w-[42vw] max-w-[760px] rounded-full border border-hot/15 bg-[radial-gradient(circle,rgba(255,22,143,0.16),transparent_64%)] shadow-[0_0_90px_rgba(255,22,143,0.14)] md:block" />

      <div className="section-shell relative grid min-h-[calc(100vh-4rem)] items-center gap-8 py-14 md:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          className="relative z-20"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-8 font-display text-sm font-black uppercase italic tracking-[0.38em] text-hot lg:text-lg lg:tracking-[0.55em]">
            Personal Design Portfolio
          </p>
          <h1 className="font-display text-[clamp(4.6rem,10vw,11rem)] font-black italic leading-[0.78] text-white drop-shadow-[10px_10px_0_rgba(0,0,0,0.65)]">
            {"\u4f5c\u54c1\u96c6"}
          </h1>
          <div className="mt-6 h-1 w-full max-w-[690px] bg-hot" />
          <p className="mt-9 max-w-2xl text-base font-medium leading-9 text-white/86 md:text-xl">
            {"聚焦包装设计、版式设计、海报设计、品牌设计、IP设计、ai动漫制作与ai真人视频制作。"}
          </p>
          <div className="mt-10 flex flex-wrap gap-6">
            <Link
              href="/about"
              className="rounded-full bg-hot px-12 py-4 text-base font-black text-ink shadow-glow transition hover:scale-[1.03]"
            >
              {"\u4e86\u89e3\u66f4\u591a"}
            </Link>
            <Link
              href="/works"
              className="rounded-full border border-white/90 px-12 py-4 text-base font-black text-white transition hover:border-hot hover:text-hot"
            >
              {"\u67e5\u770b\u4f5c\u54c1"}
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-5 text-white/88 lg:mt-16 lg:gap-7">
            {socialLinks.map((item) => (
              <span key={item.label} className="flex items-center gap-3 text-base">
                {item.label}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 42, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroShowcase />
        </motion.div>
      </div>
    </section>
  );
}
