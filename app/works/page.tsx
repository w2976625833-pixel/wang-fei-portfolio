import { CategoryCard } from "@/components/CategoryCard";
import { Reveal } from "@/components/Reveal";
import { categories } from "@/data/projects";

export default function WorksPage() {
  return (
    <main className="pt-28">
      <section className="section-shell py-16">
        <Reveal>
          <p className="mb-4 text-sm font-black uppercase italic tracking-[0.35em] text-hot">Works Category</p>
          <h1 className="font-display text-5xl font-black uppercase italic leading-none md:text-8xl">作品目录</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/68">
            按求职作品集逻辑整理为 9 个方向。每个分类点击后进入独立页面，后续可以继续扩展为作品合集或完整案例分析。
          </p>
        </Reveal>
        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal key={category.slug} delay={index * 0.05}>
              <CategoryCard category={category} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
