import { About } from "@/components/About";
import { CategoryCard } from "@/components/CategoryCard";
import { Contact } from "@/components/Contact";
import { FilmMarquee } from "@/components/FilmMarquee";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { ScrollProgressDots } from "@/components/ScrollProgressDots";
import { categories } from "@/data/projects";

export default function HomePage() {
  return (
    <main>
      <ScrollProgressDots />
      <FilmMarquee />
      <Hero />
      <About />

      <section id="works" className="py-24">
        <div className="section-shell">
          <Reveal className="mb-12 flex flex-col justify-between gap-5 border-y border-hot/30 py-8 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-sm font-black uppercase italic tracking-[0.35em] text-hot">
                Works Category
              </p>
              <h2 className="font-display text-5xl font-black uppercase italic md:text-8xl">
                {"\u4f5c\u54c1\u76ee\u5f55"}
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-white/68">
              {"作品分类覆盖包装、版式、海报、品牌、UI、IP、ai动漫制作与ai真人视频制作方向。"}
            </p>
          </Reveal>
          <div className="grid gap-7 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 0.05}>
                <CategoryCard category={category} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
