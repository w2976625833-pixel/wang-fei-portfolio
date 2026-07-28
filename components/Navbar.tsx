"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/about", label: "关于" },
  { href: "/works", label: "作品" },
  { href: "/video", label: "视频" },
  { href: "/contact", label: "联系" }
];

export function Navbar() {
  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 border-t-4 border-hot border-b border-hot/35 bg-ink/88 backdrop-blur-xl"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="section-shell flex h-20 items-center justify-between">
        <Link href="/" aria-label="首页" className="block h-8 w-32" />
        <div className="hidden items-center gap-12 text-lg font-black text-white/86 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-hot">
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="/works"
          className="rounded-full border border-hot/90 px-8 py-3 text-sm font-black uppercase text-hot shadow-glow transition hover:bg-hot hover:text-ink"
        >
          VIEW WORKS
        </Link>
      </nav>
    </motion.header>
  );
}
