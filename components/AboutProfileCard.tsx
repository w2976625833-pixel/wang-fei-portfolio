import type { HTMLAttributes } from "react";
import Image from "next/image";

type AboutProfileCardProps = HTMLAttributes<HTMLDivElement> & {
  image?: string;
  alt?: string;
  imageClassName?: string;
};

export function AboutProfileCard({
  image = "/images/about-owner.png",
  alt = "Designer profile visual",
  imageClassName = "object-cover object-center",
  className = "",
  ...props
}: AboutProfileCardProps) {
  return (
    <div
      className={`relative mx-auto flex w-full overflow-hidden rounded-2xl border border-hot/70 bg-black p-3 shadow-[0_0_38px_rgba(255,22,143,0.35)] ${className}`}
      {...props}
    >
      <div className="w-full overflow-hidden rounded-xl border border-hot/35 bg-hot/10">
        <div className="relative min-h-[520px] w-full lg:min-h-[760px]">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 48vw, (min-width: 768px) 50vw, 92vw"
            className={imageClassName}
          />
        </div>
      </div>
    </div>
  );
}
