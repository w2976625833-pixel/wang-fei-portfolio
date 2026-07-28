"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

type GalleryVariant = "standard" | "banner" | "phone" | "poster" | "detail";

type BannerGalleryProps = {
  projects: Project[];
  label?: string;
  variant?: GalleryVariant;
};

export function BannerGallery({ projects, label = "作品展示", variant = "standard" }: BannerGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const isPhone = variant === "phone";
  const isPoster = variant === "poster";
  const isDetail = variant === "detail";
  const isBanner = variant === "banner";
  const isSinglePhone = isPhone && projects.length === 1;
  const activeProject = activeIndex === null ? null : projects[activeIndex];
  const pageSize = isBanner ? 2 : Math.max(projects.length, 1);
  const totalPages = Math.max(1, Math.ceil(projects.length / pageSize));
  const visibleProjects = isBanner ? projects.slice(page * pageSize, page * pageSize + pageSize) : projects;
  const modalFrameClass = isPhone
    ? isSinglePhone
      ? "relative h-[94vh] max-h-[1080px] w-auto aspect-[9/16] max-w-[96vw] overflow-hidden rounded-2xl border border-hot/70 bg-black/40 shadow-[0_0_80px_rgba(255,22,143,0.46)]"
      : "relative h-[88vh] max-h-[900px] w-auto aspect-[9/16] max-w-[92vw] overflow-hidden rounded-2xl border border-hot/60 bg-black/45 shadow-[0_0_70px_rgba(255,22,143,0.4)]"
    : isPoster || isDetail
      ? "relative h-[88vh] max-h-[920px] w-auto aspect-[3/4] max-w-[92vw] overflow-hidden rounded-2xl border border-hot/60 bg-black/55 shadow-[0_0_70px_rgba(255,22,143,0.4)]"
      : "relative h-[82vh] w-full max-w-6xl overflow-hidden rounded-lg border border-hot/60 bg-black shadow-[0_0_70px_rgba(255,22,143,0.4)]";

  function showPrevious() {
    setActiveIndex((current) => {
      if (current === null || projects.length === 0) {
        return current;
      }

      return current === 0 ? projects.length - 1 : current - 1;
    });
  }

  function showNext() {
    setActiveIndex((current) => {
      if (current === null || projects.length === 0) {
        return current;
      }

      return current === projects.length - 1 ? 0 : current + 1;
    });
  }

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, projects.length]);

  function showPreviousPage() {
    setPage((current) => (current === 0 ? totalPages - 1 : current - 1));
  }

  function showNextPage() {
    setPage((current) => (current === totalPages - 1 ? 0 : current + 1));
  }

  if (projects.length === 0) {
    return (
      <div className="rounded-lg border border-hot/35 bg-black/60 p-10 text-center text-white/70">
        当前分类还没有上传作品。
      </div>
    );
  }

  return (
    <>
      <div
        className={
          isSinglePhone
            ? "mx-auto grid max-w-[560px] gap-6"
            : isPhone
            ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            : isPoster
              ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              : isDetail
                ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                : isBanner
                  ? "grid gap-6 md:grid-cols-2"
                  : "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        }
      >
        {visibleProjects.map((project, index) => {
          const projectIndex = isBanner ? page * pageSize + index : index;

          return (
            <motion.article
              key={project.id}
              className="group overflow-hidden rounded-lg border border-hot/35 bg-black/70 p-3 shadow-[0_0_24px_rgba(255,22,143,0.18)] transition duration-300 hover:-translate-y-2 hover:border-hot hover:shadow-[0_0_48px_rgba(255,22,143,0.42)]"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(projectIndex)}
                className="block w-full text-left"
                aria-label={`放大查看 ${project.title}`}
              >
                <div
                  className={`relative overflow-hidden rounded-md bg-card ${
                    isPhone ? "aspect-[9/16]" : isPoster || isDetail ? "aspect-[3/4]" : isBanner ? "aspect-[16/8]" : "aspect-[16/9]"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes={
                      isPhone
                        ? "(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 92vw"
                        : isPoster || isDetail
                          ? "(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 92vw"
                          : isBanner
                            ? "(min-width: 768px) 46vw, 92vw"
                            : "(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
                    }
                    className="object-contain p-2 transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute right-4 top-4 rounded-full border border-hot/60 bg-black/70 px-4 py-2 text-xs font-black text-hot opacity-0 transition duration-300 group-hover:opacity-100">
                    点击放大
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-2 pb-2 pt-4">
                  <div>
                    <p className="font-display text-sm font-black uppercase italic tracking-[0.24em] text-hot">
                      {String(projectIndex + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-xl font-black text-white">{project.title}</h3>
                  </div>
                  <span className="font-display text-xl font-black text-hot transition duration-300 group-hover:translate-x-2">
                    &gt;&gt;&gt;
                  </span>
                </div>
              </button>
            </motion.article>
          );
        })}
      </div>

      {isBanner && totalPages > 1 ? (
        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={showPreviousPage}
            className="rounded-full border border-hot/60 px-6 py-3 font-display text-sm font-black italic text-hot transition hover:bg-hot hover:text-ink"
          >
            &lt;&lt;
          </button>
          <span className="font-display text-sm font-black italic tracking-[0.24em] text-white/75">
            {String(page + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={showNextPage}
            className="rounded-full border border-hot/60 px-6 py-3 font-display text-sm font-black italic text-hot transition hover:bg-hot hover:text-ink"
          >
            &gt;&gt;
          </button>
        </div>
      ) : null}

      {activeProject ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute right-5 top-5 rounded-full border border-hot/70 bg-black px-5 py-3 text-sm font-black text-hot shadow-glow transition hover:bg-hot hover:text-ink"
            onClick={() => setActiveIndex(null)}
          >
            关闭
          </button>
          {projects.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="上一张"
                className="absolute left-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-hot/70 bg-black/70 font-display text-2xl font-black text-hot shadow-glow transition hover:scale-105 hover:bg-hot hover:text-ink md:left-8 md:size-14"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
              >
                &lt;
              </button>
              <button
                type="button"
                aria-label="下一张"
                className="absolute right-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-hot/70 bg-black/70 font-display text-2xl font-black text-hot shadow-glow transition hover:scale-105 hover:bg-hot hover:text-ink md:right-8 md:size-14"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
              >
                &gt;
              </button>
            </>
          ) : null}
          <div className={modalFrameClass} onClick={(event) => event.stopPropagation()}>
            <Image
              src={activeProject.image}
              alt={activeProject.title}
              fill
              sizes="96vw"
              className={isPhone || isPoster || isDetail ? "object-contain p-1" : "object-contain p-4"}
              priority
            />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 to-transparent p-5">
              <p className="font-display text-sm font-black uppercase italic tracking-[0.24em] text-hot">{label}</p>
              <h3 className="mt-1 text-2xl font-black text-white">{activeProject.title}</h3>
              {projects.length > 1 ? (
                <p className="mt-2 text-sm font-bold text-white/60">
                  {String((activeIndex ?? 0) + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
