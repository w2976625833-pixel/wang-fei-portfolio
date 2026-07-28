"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

const questions = [
  {
    title: "面对一个新项目，你通常会先做什么？",
    options: ["整理目标和流程", "寻找视觉灵感", "快速试做一个版本", "先理解用户情绪"]
  },
  {
    title: "你更喜欢哪一种工作状态？",
    options: ["计划清晰", "自由探索", "高效推进", "安静打磨"]
  },
  {
    title: "遇到问题时，你更依赖什么？",
    options: ["逻辑分析", "审美直觉", "实际测试", "他人反馈"]
  },
  {
    title: "你希望自己的作品给人什么感受？",
    options: ["专业可靠", "新鲜有趣", "强烈冲击", "温柔共鸣"]
  },
  {
    title: "团队合作中你常扮演什么角色？",
    options: ["推进者", "创意源", "执行者", "协调者"]
  }
];

const results = [
  {
    type: "视觉策略型",
    subtitle: "善于把目标、风格和落地路径整理成清晰方案。",
    tags: ["规划", "商业", "稳定"],
    tone: "from-[#ff168f] to-[#5b1238]"
  },
  {
    type: "创意灵感型",
    subtitle: "对图像、氛围和风格变化敏感，适合做视觉探索。",
    tags: ["审美", "灵感", "表达"],
    tone: "from-[#7c3aed] to-[#ff168f]"
  },
  {
    type: "高效执行型",
    subtitle: "擅长快速推进方案，把想法做成可交付的作品。",
    tags: ["执行", "效率", "结果"],
    tone: "from-[#06b6d4] to-[#ff168f]"
  },
  {
    type: "情绪共鸣型",
    subtitle: "擅长捕捉人的感受，让设计更有温度和记忆点。",
    tags: ["共情", "细腻", "故事"],
    tone: "from-[#f97316] to-[#ff168f]"
  }
];

export default function PersonalityTestPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const finished = answers.length === questions.length;
  const result = useMemo(() => {
    const score = answers.reduce((sum, answer) => sum + answer, 0);
    return results[score % results.length];
  }, [answers]);

  function chooseAnswer(index: number) {
    const nextAnswers = [...answers.slice(0, step), index];
    setAnswers(nextAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    }
  }

  function resetTest() {
    setStep(0);
    setAnswers([]);
  }

  return (
    <main className="min-h-screen pt-28">
      <section className="section-shell py-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-display text-sm font-black uppercase italic tracking-[0.38em] text-hot">Web App</p>
            <h1 className="mt-5 font-display text-5xl font-black italic leading-none text-white md:text-8xl">
              人格测试
            </h1>
            <p className="mt-6 max-w-xl text-lg font-semibold leading-9 text-white/68">
              通过 5 道轻量问题生成个人风格类型，适合作为 App 项目与网页交互作品展示。
            </p>
          </div>

          <div className="mx-auto w-full max-w-[430px] overflow-hidden rounded-[30px] border border-hot/50 bg-[#110b12] p-4 shadow-[0_0_70px_rgba(255,22,143,0.28)]">
            <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[radial-gradient(circle_at_20%_10%,rgba(255,22,143,0.28),transparent_34%),linear-gradient(180deg,#fff8ee,#f4ecff)] p-5 text-[#211829]">
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full bg-[#211829] px-4 py-2 text-xs font-black text-white">9:41</span>
                <span className="rounded-full bg-[#ff168f] px-4 py-2 text-xs font-black text-black">MBTI TEST</span>
              </div>

              {!finished ? (
                <div>
                  <div className="relative mb-5 h-44 overflow-hidden rounded-[22px] border border-[#e8d6bd] bg-white/70">
                    <Image
                      src="/images/personality-app/cover.png"
                      alt="人格测试封面"
                      fill
                      sizes="390px"
                      className="object-cover object-top opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#fff8ee] via-transparent to-transparent" />
                  </div>
                  <p className="text-sm font-black text-[#7a55d9]">
                    {String(step + 1).padStart(2, "0")} / {String(questions.length).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 text-2xl font-black leading-snug">{questions[step].title}</h2>
                  <div className="mt-6 grid gap-3">
                    {questions[step].options.map((option, index) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => chooseAnswer(index)}
                        className="rounded-[18px] border border-[#decab7] bg-white/80 px-5 py-4 text-left text-base font-black shadow-[0_10px_24px_rgba(55,36,70,0.08)] transition hover:-translate-y-1 hover:border-[#ff168f] hover:text-[#ff168f]"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className={`mx-auto grid size-32 place-items-center rounded-[28px] bg-gradient-to-br ${result.tone} text-4xl font-black text-white shadow-[0_18px_40px_rgba(255,22,143,0.24)]`}>
                    {result.type.slice(0, 2)}
                  </div>
                  <p className="mt-6 text-sm font-black uppercase tracking-[0.22em] text-[#7a55d9]">Your Type</p>
                  <h2 className="mt-2 text-4xl font-black">{result.type}</h2>
                  <p className="mx-auto mt-4 max-w-xs text-base font-bold leading-7 text-[#665b67]">{result.subtitle}</p>
                  <div className="mt-5 flex justify-center gap-2">
                    {result.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-[#ff168f] px-4 py-2 text-sm font-black text-white">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={resetTest}
                    className="mt-7 h-12 rounded-full bg-[#211829] px-8 text-sm font-black text-white transition hover:bg-[#ff168f]"
                  >
                    再测一次
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
