"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type ShowcaseItem = {
  title: string;
  image: string;
  ratio: string;
};

const showcaseItems: ShowcaseItem[] = [
  {
    title: "\u6d77\u62a5\u8bbe\u8ba1",
    image: "/images/poster/poster-01.png",
    ratio: "aspect-[4/5]"
  },
  {
    title: "banner\u8bbe\u8ba1",
    image: "/images/banner/banner-01.webp",
    ratio: "aspect-[16/9]"
  },
  {
    title: "IP\u5f62\u8c61\u8bbe\u8ba1",
    image: "/images/ip/ip-01.png",
    ratio: "aspect-[16/10]"
  },
  {
    title: "UI\u542f\u52a8\u9875\u8bbe\u8ba1",
    image: "/images/app-launch/app-launch-01.png",
    ratio: "aspect-[16/10]"
  }
];

export function HeroShowcase() {
  return (
    <motion.div
      className="relative z-10 mx-auto w-full max-w-[680px] py-10 md:py-0"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="absolute inset-[-12%] bg-[radial-gradient(circle_at_50%_50%,rgba(255,22,143,0.34),rgba(255,22,143,0.1)_38%,transparent_70%)] blur-3xl" />
      <motion.div
        className="absolute left-1/2 top-1/2 hidden aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-hot/20 md:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute left-1/2 top-1/2 hidden aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 md:block"
        animate={{ rotate: -360 }}
        transition={{ duration: 68, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[28px] border border-hot/45 bg-black/78 p-4 shadow-[0_0_55px_rgba(255,22,143,0.24)] backdrop-blur-md md:p-5">
        <div className="mb-4 flex items-center justify-between border-b border-hot/20 pb-3">
          <div>
            <p className="font-display text-xs font-black uppercase italic tracking-[0.28em] text-hot">
              Selected Works
            </p>
            <p className="mt-1 text-sm font-semibold text-white/60">{"\u89c6\u89c9\u4f5c\u54c1\u9884\u89c8"}</p>
          </div>
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-hot" />
            <span className="h-2 w-2 rounded-full bg-hot/45" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[0.95fr_1.05fr]">
          <article className="overflow-hidden rounded-[22px] border border-hot/35 bg-[#0b060a] p-3">
            <div className={`relative ${showcaseItems[0].ratio} overflow-hidden rounded-2xl bg-card`}>
              <Image
                src={showcaseItems[0].image}
                alt={showcaseItems[0].title}
                fill
                priority
                sizes="(min-width: 1024px) 280px, 80vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 font-display text-2xl font-black italic text-white">
                {showcaseItems[0].title}
              </p>
            </div>
          </article>

          <div className="grid content-between gap-4">
            {showcaseItems.slice(1).map((item, index) => (
              <article
                key={item.title}
                className="grid grid-cols-[1.2fr_0.8fr] items-center gap-4 rounded-[22px] border border-hot/30 bg-[#0b060a]/90 p-3"
              >
                <div className={`relative ${item.ratio} overflow-hidden rounded-2xl bg-card`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 220px, 50vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-xs font-black italic tracking-[0.26em] text-hot">
                    0{index + 2}
                  </p>
                  <p className="mt-2 text-xl font-black text-white md:text-2xl">{item.title}</p>
                  <div className="mt-4 h-1 w-16 bg-hot" />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs font-black tracking-[0.16em] text-white/55">
          <span className="rounded-full border border-hot/20 py-3">PORTFOLIO</span>
          <span className="rounded-full border border-hot/20 py-3">DESIGN</span>
          <span className="rounded-full border border-hot/20 py-3">2026</span>
        </div>
      </div>
    </motion.div>
  );
}
