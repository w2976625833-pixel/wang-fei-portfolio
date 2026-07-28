"use client";

import Image from "next/image";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  if (project.videoUrl) {
    const match = project.id.match(/(\d+)$/);
    const number = match ? match[1].padStart(2, "0") : "01";

    return (
      <a
        href={project.videoUrl}
        aria-label={`Open ${project.title} on Bilibili`}
        className="group block overflow-hidden rounded-lg border border-hot/30 bg-card transition duration-300 hover:-translate-y-1 hover:border-hot/80 hover:shadow-glow"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#090509]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,22,143,0.24),transparent_38%),linear-gradient(0deg,rgba(0,0,0,0.92),rgba(0,0,0,0.08)_58%,rgba(0,0,0,0.34))]" />
          <div className="absolute inset-x-5 top-5 flex items-center justify-between">
            <span className="rounded-full border border-hot/60 bg-black/65 px-4 py-1 font-display text-xs font-black italic tracking-[0.22em] text-hot">
              BILIBILI
            </span>
            <span className="rounded-full bg-hot px-3 py-1 font-display text-sm font-black italic text-black">{number}</span>
          </div>
          <div className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-hot/80 bg-black/62 shadow-[0_0_35px_rgba(255,22,143,0.42)] transition duration-300 group-hover:scale-105 group-hover:bg-hot md:h-20 md:w-20">
            <span className="ml-1 h-0 w-0 border-y-[14px] border-l-[22px] border-y-transparent border-l-white transition duration-300 group-hover:border-l-black" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="mb-3 h-1 w-16 bg-hot" />
            <h3 className="font-display text-2xl font-black italic text-white">{project.title}</h3>
            <p className="mt-2 text-sm font-semibold text-white/62">
              {"\u70b9\u51fb\u76f4\u63a5\u6253\u5f00 B \u7ad9\u539f\u89c6\u9891"}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between p-5">
          <div>
            <p className="text-sm leading-6 text-white/58">{project.description}</p>
            <p className="mt-2 break-all text-xs font-semibold text-hot/80">{project.videoUrl}</p>
          </div>
          <span className="ml-4 shrink-0 font-display text-2xl font-black text-hot transition duration-300 group-hover:translate-x-1">
            &gt;&gt;&gt;
          </span>
        </div>
      </a>
    );
  }

  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-card transition duration-300 hover:border-hot/80 hover:shadow-glow">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
      </div>
      <div className="p-5">
        <h3 className="font-display text-2xl font-black uppercase italic text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-white/58">{project.description}</p>
      </div>
    </article>
  );
}
