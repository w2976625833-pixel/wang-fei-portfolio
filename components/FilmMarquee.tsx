const marqueeText =
  "包装设计 ✦ 版式设计 ✦ 海报设计 ✦ 品牌设计 ✦ IP设计 ✦ ai动漫制作 ✦ ai真人视频制作 ✦";

const perforations = Array.from({ length: 34 }, (_, index) => index);

export function FilmMarquee() {
  return (
    <div className="relative mt-20 h-14 overflow-hidden border-y-2 border-black bg-[#ff008c] text-ink shadow-[0_0_34px_rgba(255,0,140,0.42)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-[10px] items-center justify-around bg-black/20 px-2">
        {perforations.map((item) => (
          <span key={`top-${item}`} className="h-[6px] w-5 rounded-[3px] bg-black md:w-8" />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[10px] items-center justify-around bg-black/20 px-2">
        {perforations.map((item) => (
          <span key={`bottom-${item}`} className="h-[6px] w-5 rounded-[3px] bg-black md:w-8" />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-3 left-0 w-16 bg-gradient-to-r from-[#ff008c] to-transparent" />
      <div className="pointer-events-none absolute inset-y-3 right-0 w-16 bg-gradient-to-l from-[#ff008c] to-transparent" />

      <div className="film-marquee-track flex h-full items-center whitespace-nowrap pt-px font-display text-base font-black uppercase italic tracking-[0.2em] md:text-xl">
        <span className="mx-8">{marqueeText}</span>
        <span className="mx-8">{marqueeText}</span>
        <span className="mx-8">{marqueeText}</span>
      </div>
    </div>
  );
}
