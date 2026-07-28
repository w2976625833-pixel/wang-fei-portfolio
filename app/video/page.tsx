import Image from "next/image";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { getCategory, getProjectsByCategory } from "@/data/projects";

export default function VideoPage() {
  const category = getCategory("video");
  const projects = getProjectsByCategory("video");

  return (
    <main className="pt-28">
      <section className="section-shell py-16">
        <Reveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase italic tracking-[0.35em] text-hot">
              {"09 / \u89c6\u9891"}
            </p>
            <h1 className="font-display text-6xl font-black uppercase italic leading-none md:text-9xl">Video</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/62">
              {"\u8fd9\u91cc\u96c6\u4e2d\u5c55\u793a B \u7ad9\u89c6\u9891\u4f5c\u54c1\u94fe\u63a5\uff0c\u6bcf\u5f20\u5361\u7247\u90fd\u662f\u72ec\u7acb\u7684\u89c6\u9891\u5165\u53e3\u3002\u70b9\u51fb\u5c01\u9762\u3001\u6807\u9898\u6216\u5361\u7247\u533a\u57df\uff0c\u53ef\u76f4\u63a5\u8df3\u8f6c\u5230\u54d4\u54e9\u54d4\u54e9\u539f\u89c6\u9891\u3002"}
            </p>
          </div>
          {category && (
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-hot/35 bg-card">
              <Image src={category.image} alt="Video works" fill priority sizes="60vw" className="object-cover" />
            </div>
          )}
        </Reveal>
      </section>

      <section className="section-shell border-t border-hot/30 py-16">
        <Reveal className="mb-10">
          <p className="mb-3 text-sm font-black uppercase italic tracking-[0.35em] text-hot">Motion Works</p>
          <h2 className="font-display text-4xl font-black uppercase italic text-white">{"\u89c6\u9891\u4f5c\u54c1"}</h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
