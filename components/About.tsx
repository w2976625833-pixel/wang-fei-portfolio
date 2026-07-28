import { AboutProfileCard } from "@/components/AboutProfileCard";
import { Reveal } from "@/components/Reveal";

const info = [
  ["姓名", "王菲"],
  ["电话", "18034600936"],
  ["微信", "18034600936"],
  ["邮箱", "2976625833@qq.com"]
];

const directions = [
  "包装设计",
  "版式设计",
  "海报设计",
  "品牌设计",
  "IP设计",
  "AI动漫制作",
  "AI真人视频制作"
];

const experience = {
  company: "派克（北京）影视传媒有限公司",
  role: "动漫制作技术实习生",
  date: "2024.07 - 2026.06",
  points: [
    "参与多部动画及数字内容项目制作，熟悉从策划、设计、制作到交付的完整流程。",
    "负责动画素材整理、项目文件管理及制作辅助，参与角色与场景制作、画面优化。",
    "完成视频剪辑、字幕包装、特效处理及成片输出，配合品牌宣传与创意短视频制作。"
  ]
};

const projects = [
  "围绕商业海报、TVC概念、角色与场景设定、AI短视频分镜及提示词展开视觉创作。",
  "完成APP/UI启动页、作品集网页、IP形象、字体设计等项目，强化信息层级与视觉统一。",
  "能够根据需求快速拆解风格、统一尺寸与角色一致性，并完成多轮迭代优化。"
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="section-shell">
        <Reveal className="mb-14 flex items-center gap-6">
          <span className="h-1 w-20 bg-hot" />
          <h2 className="font-display text-6xl font-black uppercase italic text-hot drop-shadow-[0_0_18px_rgba(255,22,143,0.55)] md:text-8xl">
            关于我
          </h2>
          <span className="hidden h-px flex-1 bg-hot/70 md:block" />
          <span className="font-display text-5xl font-black text-hot">&gt;&gt;&gt;</span>
        </Reveal>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <Reveal className="grid gap-6">
            <AboutProfileCard className="max-w-none" imageClassName="object-cover object-center" />

            <section className="rounded-lg border border-hot/45 bg-black/45 p-6 shadow-[0_0_35px_rgba(255,22,143,0.12)]">
              <h3 className="mb-5 inline-block rounded-tr-xl border border-hot bg-black/70 px-8 py-3 text-3xl font-black text-white">
                项目信息
              </h3>
              <ul className="grid gap-3 text-base leading-8 text-white/82">
                {projects.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-3 size-2 shrink-0 rounded-full bg-hot shadow-glow" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.1} className="grid gap-6">
            <section className="rounded-lg border border-hot/45 bg-black/45 p-6 shadow-[0_0_35px_rgba(255,22,143,0.12)]">
              <h3 className="mb-6 inline-block rounded-tr-xl border border-hot bg-black/70 px-8 py-3 text-3xl font-black text-white">
                基本信息
              </h3>
              <div className="grid gap-4">
                {info.map(([label, value]) => (
                  <div key={label} className="flex border-b border-hot/25 pb-3 text-xl">
                    <span className="w-24 shrink-0 font-black text-hot">{label}:</span>
                    <span className="text-white">{value}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-hot/45 bg-black/45 p-6 shadow-[0_0_35px_rgba(255,22,143,0.12)]">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-sm font-black uppercase italic tracking-[0.22em] text-hot">
                    Work Experience
                  </p>
                  <h3 className="text-2xl font-black text-white">{experience.company}</h3>
                  <p className="mt-2 text-xl font-black text-hot">{experience.role}</p>
                </div>
                <span className="font-display text-lg font-black italic text-hot">{experience.date}</span>
              </div>
              <ul className="grid gap-3 text-base leading-8 text-white/82">
                {experience.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-3 size-2 shrink-0 rounded-full bg-hot shadow-glow" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-lg border border-hot/45 bg-black/45 p-6 shadow-[0_0_35px_rgba(255,22,143,0.12)]">
              <h3 className="mb-5 inline-block rounded-tr-xl border border-hot bg-black/70 px-8 py-3 text-3xl font-black text-white">
                设计方向
              </h3>
              <div className="flex flex-wrap gap-3">
                {directions.map((item) => (
                  <span key={item} className="rounded-full border border-hot/45 px-5 py-3 text-base font-black text-hot">
                    {item}
                  </span>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
