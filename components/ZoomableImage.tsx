"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ZoomableImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

export function ZoomableImage({
  src,
  alt,
  sizes = "60vw",
  priority = false,
  className = "",
  imageClassName = "object-contain p-3"
}: ZoomableImageProps) {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  function openPreview() {
    setScale(1);
    setOpen(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={openPreview}
        className={`group relative block overflow-hidden rounded-lg border border-hot/35 bg-card text-left shadow-[0_0_36px_rgba(255,22,143,0.18)] transition duration-300 hover:border-hot hover:shadow-[0_0_56px_rgba(255,22,143,0.32)] ${className}`}
        aria-label={`放大查看 ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`${imageClassName} transition duration-500 group-hover:scale-[1.02]`}
        />
        <span className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-hot/60 bg-black/75 px-4 py-2 text-xs font-black text-hot opacity-0 transition duration-300 group-hover:opacity-100">
          点击放大
        </span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-5 top-5 z-10 rounded-full border border-hot/70 bg-black px-5 py-3 text-sm font-black text-hot shadow-glow transition hover:bg-hot hover:text-ink"
          >
            关闭
          </button>

          <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-full border border-hot/50 bg-black/70 px-4 py-2 text-xs font-bold text-white/70">
            <span>滚轮缩放</span>
            <span className="text-hot">{Math.round(scale * 100)}%</span>
          </div>

          <div
            className="relative h-[90vh] w-[96vw] overflow-auto rounded-lg border border-hot/55 bg-black/70 shadow-[0_0_80px_rgba(255,22,143,0.4)]"
            onClick={(event) => event.stopPropagation()}
            onWheel={(event) => {
              event.preventDefault();
              const nextScale = event.deltaY < 0 ? scale + 0.12 : scale - 0.12;
              setScale(Math.min(3, Math.max(0.7, nextScale)));
            }}
          >
            <div
              className="relative mx-auto h-full min-h-[760px] w-full origin-center"
              style={{ transform: `scale(${scale})`, transition: "transform 120ms ease-out" }}
            >
              <Image src={src} alt={alt} fill sizes="96vw" className="object-contain p-2" priority />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
