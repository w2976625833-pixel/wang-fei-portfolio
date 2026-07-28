import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const contacts = [
  { label: "电话", value: "18034600936", href: "tel:18034600936" },
  { label: "邮箱", value: "2976625833@qq.com", href: "mailto:2976625833@qq.com" },
  { label: "微信", value: "18034600936", href: "#contact" }
];

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-24">
      <div className="section-shell">
        <Reveal>
          <div className="relative overflow-hidden border-y border-hot/35 bg-black py-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_44%,rgba(255,22,143,0.24),transparent_34%),radial-gradient(circle_at_12%_72%,rgba(255,22,143,0.12),transparent_30%)]" />
            <div className="relative grid gap-10 lg:grid-cols-[0.95fr_0.75fr]">
              <div>
                <p className="mb-4 text-sm font-black uppercase italic tracking-[0.35em] text-hot">
                  Contact
                </p>
                <h2 className="font-display text-5xl font-black uppercase italic leading-none text-white md:text-8xl">
                  感谢观看
                  <span className="mt-4 block text-xl tracking-[0.28em] text-hot md:text-3xl">
                    THANK YOU
                  </span>
                </h2>
                <p className="mt-7 max-w-2xl text-base font-semibold leading-8 text-white/78 md:text-lg">
                  创意不止，设计不息，未来可期。感谢您花时间浏览我的作品集，如果您对我的设计感兴趣，或有合作意向，欢迎随时与我联系。
                </p>

                <div className="mt-9 grid gap-1">
                  {contacts.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between border-b border-white/10 py-5 text-white/70 transition hover:border-hot hover:text-hot"
                    >
                      <span className="text-sm font-bold uppercase tracking-[0.24em]">{item.label}</span>
                      <span className="text-right font-display text-lg font-black italic">{item.value}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="absolute h-72 w-72 rounded-full bg-hot/25 blur-3xl md:h-96 md:w-96" />
                <div className="relative w-full max-w-[430px] rounded-[28px] border border-hot/65 bg-[#090409] p-5 shadow-[0_0_48px_rgba(255,22,143,0.34)]">
                  <div className="mb-4 flex items-center justify-between border-b border-hot/25 pb-4">
                    <span className="text-sm font-black uppercase italic tracking-[0.28em] text-hot">
                      WeChat
                    </span>
                    <span className="font-display text-sm font-black italic text-white/70">
                      18034600936
                    </span>
                  </div>
                  <div className="rounded-2xl border border-hot/35 bg-white p-4">
                    <Image
                      src="/images/wechat-qr-clean.jpg"
                      alt="微信二维码"
                      width={900}
                      height={900}
                      sizes="(min-width: 1024px) 360px, 82vw"
                      className="h-auto w-full rounded-xl object-contain"
                    />
                  </div>
                  <p className="mt-4 text-center text-sm font-black tracking-[0.22em] text-hot">
                    扫码添加微信
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
