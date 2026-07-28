"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Category } from "@/data/projects";

type CategoryCardProps = {
  category: Category;
};

function CategoryIcon({ slug }: { slug: string }) {
  const base = "pointer-events-none absolute bottom-12 right-8 h-28 w-28 opacity-70 md:h-32 md:w-32";

  if (slug === "mobile-app") {
    return (
      <div className={base}>
        <div className="mx-auto h-28 w-20 rounded-2xl border-4 border-hot bg-gradient-to-b from-hot/55 to-hot/10 p-3 md:h-32">
          <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-hot/80" />
          <div className="mb-3 h-9 rounded-lg border border-hot/60 bg-black/55" />
          <div className="mb-2 h-4 rounded bg-hot/70" />
          <div className="h-4 w-10 rounded bg-hot/45" />
        </div>
      </div>
    );
  }

  if (slug === "ui-design") {
    return (
      <div className={base}>
        <div className="mx-auto h-28 w-20 rounded-2xl border-4 border-hot bg-gradient-to-b from-hot/40 to-transparent p-3 md:h-32">
          <div className="mb-4 size-8 rounded-full bg-hot/70" />
          <div className="mb-3 h-5 rounded bg-hot/70" />
          <div className="h-4 w-12 rounded bg-hot/45" />
        </div>
      </div>
    );
  }

  if (slug === "video" || slug === "vd-design") {
    return (
      <div className={base}>
        <div className="flex h-24 w-28 items-center justify-center rounded-xl bg-gradient-to-br from-hot to-hot/20 md:h-28 md:w-32">
          <span className="ml-2 h-0 w-0 border-y-[22px] border-l-[34px] border-y-transparent border-l-black" />
        </div>
      </div>
    );
  }

  if (slug === "ip-design") {
    return (
      <div className={base}>
        <div className="relative mx-auto size-24 rounded-full bg-hot/80 md:size-28">
          <span className="absolute -left-5 top-12 size-8 rounded-full bg-hot" />
          <span className="absolute -right-5 top-12 size-8 rounded-full bg-hot" />
          <span className="absolute left-1/2 top-[-18px] h-8 w-4 -translate-x-1/2 rounded-full bg-hot" />
          <span className="absolute bottom-8 left-8 h-7 w-14 rounded bg-black" />
        </div>
      </div>
    );
  }

  if (slug === "packaging-design" || slug === "brand-design") {
    return (
      <div className={base}>
        <div className="mx-auto mt-5 h-20 w-24 rotate-45 bg-gradient-to-br from-hot to-hot/25 shadow-glow md:h-24 md:w-28" />
      </div>
    );
  }

  if (slug === "layout-design" || slug === "banner-design") {
    return (
      <div className={base}>
        <div className="grid h-28 w-28 grid-cols-[1.1fr_0.9fr] gap-3 md:h-32 md:w-32">
          <span className="row-span-2 bg-gradient-to-b from-hot to-hot/20" />
          <span className="bg-hot/80" />
          <span className="bg-hot/45" />
        </div>
      </div>
    );
  }

  return (
    <div className={base}>
      <div className="mx-auto h-24 w-20 border-4 border-hot bg-gradient-to-b from-hot/60 to-transparent md:h-28 md:w-24">
        <div className="-mt-6 h-8 border-b-4 border-hot" />
      </div>
    </div>
  );
}

export function CategoryCard({ category }: CategoryCardProps) {
  const displayName = category.cnName;
  const isLongTitle = displayName.length > 7;

  return (
    <motion.article
      className="group relative min-h-[280px] overflow-hidden rounded-lg border border-hot/35 bg-black shadow-[0_0_22px_rgba(255,22,143,0.22)] transition duration-300 will-change-transform hover:z-20 hover:border-hot hover:shadow-[0_0_54px_rgba(255,22,143,0.58)] md:min-h-[320px]"
      whileHover={{ y: -10, scale: 1.05 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={category.slug === "video" ? "/video" : `/works/${category.slug}`} className="block h-full p-7 md:p-8">
        <span className="absolute inset-0 bg-gradient-to-br from-hot/30 via-hot/8 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
        <span className="absolute inset-x-0 bottom-0 h-24 translate-y-12 bg-hot/25 blur-3xl opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-80" />
        <span className="relative z-10 block font-display text-5xl font-black italic text-hot">{category.number}.</span>
        <span className="absolute right-8 top-8 font-display text-4xl font-black text-hot">...</span>
        <h3
          className={`relative z-10 mt-8 max-w-[260px] break-all font-display font-black italic leading-[1.08] text-white ${
            isLongTitle ? "text-3xl md:text-[2.55rem]" : "text-[2.75rem] md:text-5xl"
          }`}
        >
          {displayName}
        </h3>
        <div className="relative z-10 mt-5 h-1 w-16 bg-hot" />
        <span className="absolute bottom-8 right-8 font-display text-xl font-black text-hot transition duration-300 group-hover:translate-x-4">
          &gt;&gt;&gt;
        </span>
        <CategoryIcon slug={category.slug} />
      </Link>
    </motion.article>
  );
}
