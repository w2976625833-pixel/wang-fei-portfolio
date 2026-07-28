import { notFound } from "next/navigation";
import { BannerGallery } from "@/components/BannerGallery";
import { Reveal } from "@/components/Reveal";
import { ZoomableImage } from "@/components/ZoomableImage";
import { categories, getCategory, getProjectsByCategory } from "@/data/projects";

type CategoryPageProps = {
  params: {
    id: string;
  };
};

const legacySlugMap: Record<string, string> = {
  banner: "layout-design",
  banners: "layout-design",
  poster: "poster-design",
  posters: "poster-design",
  icon: "brand-design",
  logo: "brand-design",
  ui: "ui-design",
  ip: "packaging-design",
  video: "video"
};

function withBasePath(url?: string) {
  if (!url) {
    return undefined;
  }

  if (!url.startsWith("/")) {
    return url;
  }

  return `${process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? ""}${url}`;
}

export function generateStaticParams() {
  return categories
    .filter((category) => category.slug !== "video")
    .map((category) => ({ id: category.slug }));
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const normalizedId = legacySlugMap[params.id] ?? params.id;
  const category = getCategory(normalizedId);

  if (!category || category.slug === "video") {
    notFound();
  }

  const projects = getProjectsByCategory(category.slug);
  const isUiLaunchCategory = category.slug === "vd-design";
  const isPosterCategory = category.slug === "poster-design";
  const isBannerCategory = category.slug === "layout-design";
  const isProductDetailCategory = category.slug === "ui-design";
  const isMobileAppCategory = category.slug === "mobile-app";
  const appProject = isMobileAppCategory ? projects[0] : null;
  const appWebsiteUrl = withBasePath(appProject?.websiteUrl);
  const appDownloadUrl = withBasePath(appProject?.downloadUrl);

  return (
    <main className="pt-28">
      <section className="section-shell py-16">
        <Reveal className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase italic tracking-[0.35em] text-hot">
              {category.number} / {category.cnName}
            </p>
            <h1 className="font-display text-5xl font-black uppercase italic leading-none md:text-8xl">
              {category.cnName}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/62">{category.description}</p>
          </div>
          <ZoomableImage
            src={category.image}
            alt={category.cnName}
            priority
            sizes="60vw"
            className="aspect-[16/10]"
            imageClassName="object-contain p-3"
          />
        </Reveal>
      </section>

      {isMobileAppCategory && appProject ? (
        <section className="section-shell border-t border-hot/30 py-16">
          <Reveal className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <div className="rounded-lg border border-hot/35 bg-black p-6 shadow-glow">
              <ZoomableImage
                src={appProject.image}
                alt={appProject.title}
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="aspect-[16/10]"
                imageClassName="object-contain p-3"
              />
            </div>
            <div className="flex flex-col justify-center rounded-lg border border-hot/35 bg-card/70 p-7 md:p-10">
              <p className="font-display text-sm font-black uppercase italic tracking-[0.35em] text-hot">Mobile App</p>
              <h2 className="mt-4 font-display text-4xl font-black italic text-white md:text-6xl">
                {appProject.title}
              </h2>
              <p className="mt-6 text-lg leading-9 text-white/70">{appProject.description}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                {appWebsiteUrl ? (
                  <a
                    href={appWebsiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full bg-hot px-8 py-4 text-center text-lg font-black text-black transition duration-300 hover:-translate-y-1 hover:shadow-glow"
                  >
                    网页查看
                  </a>
                ) : null}
                {appDownloadUrl ? (
                  <a
                    href={appDownloadUrl}
                    download
                    className="inline-flex rounded-full border border-hot/70 px-8 py-4 text-center text-lg font-black text-hot transition duration-300 hover:-translate-y-1 hover:bg-hot hover:text-black hover:shadow-glow"
                  >
                    手机下载 APK
                  </a>
                ) : null}
              </div>
              {appWebsiteUrl ? (
                <p className="mt-5 break-all text-sm text-white/45">网页: {appWebsiteUrl}</p>
              ) : null}
              {appDownloadUrl ? (
                <p className="mt-2 break-all text-sm text-white/45">APK: {appDownloadUrl}</p>
              ) : null}
            </div>
          </Reveal>
        </section>
      ) : null}

      {!isUiLaunchCategory && !isMobileAppCategory ? (
        <section className="section-shell border-t border-hot/30 py-16">
          <Reveal className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-sm font-black uppercase italic tracking-[0.35em] text-hot">Project List</p>
              <h2 className="font-display text-4xl font-black uppercase italic text-white">所有作品</h2>
            </div>
          </Reveal>
          <BannerGallery
            projects={projects}
            label={category.cnName}
            variant={
              isPosterCategory
                ? "poster"
                : isProductDetailCategory
                  ? "detail"
                  : isBannerCategory
                    ? "banner"
                    : "standard"
            }
          />
        </section>
      ) : null}
    </main>
  );
}
