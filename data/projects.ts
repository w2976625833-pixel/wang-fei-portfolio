export type Category = {
  slug: string;
  number: string;
  name: string;
  cnName: string;
  image: string;
  description: string;
};

export type Project = {
  id: string;
  category: string;
  title: string;
  image: string;
  description: string;
  videoUrl?: string;
  websiteUrl?: string;
  downloadUrl?: string;
};

const zh = {
  poster: "\u6d77\u62a5\u8bbe\u8ba1",
  banner: "banner\u8bbe\u8ba1",
  ip: "IP\u5f62\u8c61\u8bbe\u8ba1",
  icon: "\u56fe\u6807\u8bbe\u8ba1",
  product: "\u7535\u5546\u4e3b\u56fe\u548c\u8be6\u60c5\u9875\u8bbe\u8ba1",
  drama: "AI\u5267\u7684\u8bbe\u5b9a\u56fe\u8bbe\u8ba1",
  launch: "UI\u542f\u52a8\u9875\u8bbe\u8ba1",
  other: "\u5176\u4ed6\u8bbe\u8ba1",
  video: "\u89c6\u9891",
  app: "App\u9879\u76ee"
};

const posterImageFiles = [
  "poster-01.png",
  "poster-02.png",
  "poster-05.png",
  "poster-06.png",
  "poster-07.png",
  "poster-08.png",
  "poster-09.png",
  "poster-10.png",
  "poster-11.png",
  "poster-12.png",
  "poster-13.png",
  "poster-14.png",
  "poster-17.png",
  "poster-19.png",
  "poster-20.png"
];

const posterProjects: Project[] = posterImageFiles.map((fileName, index) => ({
  id: `poster-${String(index + 1).padStart(2, "0")}`,
  category: "poster-design",
  title: `${zh.poster} ${String(index + 1).padStart(2, "0")}`,
  image: `/images/poster/${fileName}`,
  description: "\u5546\u4e1a\u6d77\u62a5\u3001\u6d3b\u52a8\u89c6\u89c9\u4e0e\u4e3b\u9898\u753b\u9762\u8bbe\u8ba1\u5c55\u793a\u3002"
}));

const bannerImageFiles = [
  "banner-01.webp",
  "banner-02.webp",
  "banner-03.webp",
  "banner-04.webp",
  "banner-05.jpg",
  "banner-06.jpg"
];

const bannerProjects: Project[] = bannerImageFiles.map((fileName, index) => ({
  id: `banner-${String(index + 1).padStart(2, "0")}`,
  category: "layout-design",
  title: `${zh.banner} ${String(index + 1).padStart(2, "0")}`,
  image: `/images/banner/${fileName}`,
  description: "\u7535\u5546\u6a2a\u5e45\u3001\u6d3b\u52a8\u9996\u5c4f\u4e0e\u8fd0\u8425\u89c6\u89c9\u8bbe\u8ba1\u5c55\u793a\u3002"
}));

const ipProjects: Project[] = Array.from({ length: 3 }, (_, index) => ({
  id: `ip-image-${String(index + 1).padStart(2, "0")}`,
  category: "packaging-design",
  title: `${zh.ip} ${String(index + 1).padStart(2, "0")}`,
  image: `/images/ip/ip-${String(index + 1).padStart(2, "0")}.png`,
  description: "IP\u89d2\u8272\u5f62\u8c61\u3001\u54c1\u724c\u5ef6\u5c55\u4e0e\u5e94\u7528\u7cfb\u7edf\u8bbe\u8ba1\u5c55\u793a\u3002"
}));

const iconProjects: Project[] = Array.from({ length: 4 }, (_, index) => ({
  id: `icon-design-${String(index + 1).padStart(2, "0")}`,
  category: "brand-design",
  title: `${zh.icon} ${String(index + 1).padStart(2, "0")}`,
  image: `/images/icons/icon-${String(index + 1).padStart(2, "0")}.png`,
  description: "\u56fe\u6807\u9020\u578b\u3001\u89c6\u89c9\u7b26\u53f7\u4e0e\u98ce\u683c\u5316\u7cfb\u7edf\u8bbe\u8ba1\u5c55\u793a\u3002"
}));

const productImageFiles = [
  "product-01.png",
  "product-02.jpg",
  "product-03.png",
  "product-04.png",
  "product-05.png",
  "product-06.png",
  "product-07.png",
  "product-08.png",
  "product-09.png",
  "product-10.png",
  "product-11.jpg",
  "product-12.png",
  "product-13.png",
  "product-14.png"
];

const productProjects: Project[] = productImageFiles.map((fileName, index) => ({
  id: `product-detail-${String(index + 1).padStart(2, "0")}`,
  category: "ui-design",
  title: `${zh.product} ${String(index + 1).padStart(2, "0")}`,
  image: `/images/product-detail/${fileName}`,
  description: "\u7535\u5546\u4e3b\u56fe\u3001\u4ea7\u54c1\u5356\u70b9\u89c6\u89c9\u4e0e\u8be6\u60c5\u9875\u957f\u56fe\u8bbe\u8ba1\u5c55\u793a\u3002"
}));

const aiDramaProjects: Project[] = Array.from({ length: 4 }, (_, index) => ({
  id: `ai-drama-${String(index + 1).padStart(2, "0")}`,
  category: "ip-design",
  title: `${zh.drama} ${String(index + 1).padStart(2, "0")}`,
  image: `/images/ai-drama/ai-drama-${String(index + 1).padStart(2, "0")}.png`,
  description: "AI\u77ed\u5267\u4eba\u7269\u3001\u573a\u666f\u3001\u5206\u955c\u6c1b\u56f4\u4e0e\u89c6\u89c9\u8bbe\u5b9a\u5c55\u793a\u3002"
}));

const appLaunchProjects: Project[] = ["app-launch-13.png"].map((fileName, index) => ({
  id: `ui-launch-${String(index + 1).padStart(2, "0")}`,
  category: "vd-design",
  title: `${zh.launch} ${String(index + 1).padStart(2, "0")}`,
  image: `/images/app-launch/${fileName}`,
  description: "APP\u542f\u52a8\u9875\u3001\u5f00\u5c4f\u89c6\u89c9\u4e0e\u79fb\u52a8\u7aef\u9996\u5c4f\u8bbe\u8ba1\u5c55\u793a\u3002"
}));

const otherDesignImageFiles = [
  "other-01.webp",
  "other-02.webp",
  "other-03.webp",
  "other-04.webp",
  "other-05.webp",
  "other-06.webp",
  "other-07.png"
];

const otherDesignProjects: Project[] = otherDesignImageFiles.map((fileName, index) => ({
  id: `other-design-${String(index + 1).padStart(2, "0")}`,
  category: "banner-design",
  title: `${zh.other} ${String(index + 1).padStart(2, "0")}`,
  image: `/images/other-design/${fileName}`,
  description: "\u7efc\u5408\u89c6\u89c9\u3001\u63d2\u753b\u7d20\u6750\u3001\u5b57\u4f53\u8bbe\u8ba1\u4e0e\u98ce\u683c\u5316\u753b\u9762\u5c55\u793a\u3002"
}));

const videoEntries = [
  ["bilibili-video-01", "AI\u77ed\u5267-\u300a\u94a5\u5319\u300b", "https://www.bilibili.com/video/BV1oNgZ6nEYj/", "/images/video/video-01.jpg"],
  ["bilibili-video-02", "AI\u77ed\u5267-\u300a\u87cb\u87c0\u300b", "https://www.bilibili.com/video/BV1jNgZ6HEyX/", "/images/video/video-02.jpg"],
  ["bilibili-video-03", "\u9ad8\u7aef\u6728\u684c\u5e7f\u544a", "https://www.bilibili.com/video/BV1oNgZ6nETQ/", "/images/video/video-03.jpg"],
  ["bilibili-video-04", "\u624b\u673a\u58f3\u5e7f\u544a", "https://www.bilibili.com/video/BV1dKgZ6SEyT/", "/images/video/video-04.jpg"],
  ["bilibili-video-05", "\u300a\u9e23\u6f6e\u300b\u4eba\u7269-\u98de\u96ea\u5c55\u793a\u89c6\u9891", "https://www.bilibili.com/video/BV1jKgZ6DEHF/", "/images/video/video-05.jpg"],
  ["bilibili-video-06", "\u300a\u5965\u7ef4\u59c6\u300b\u6d17\u8863\u6db2TVC\u5e7f\u544a", "https://www.bilibili.com/video/BV1jKgZ6DEFC/", "/images/video/video-06.jpg"],
  ["bilibili-video-07", "\u5c0f\u6e38\u620f\u89c6\u9891\u5c0f\u732b\u63a5\u51b0\u6fc0\u51cc", "https://www.bilibili.com/video/BV1RaK16zER2/", "/images/video/video-07.jpg"],
  ["bilibili-video-08", "\u300a\u5965\u7ef4\u59c6\u300b\u6d17\u8863\u6db2TVC\u5e7f\u544a", "https://www.bilibili.com/video/BV1daK16zEui/", "/images/video/video-08.jpg"],
  ["bilibili-video-09", "\u5c0f\u6e38\u620f\u89c6\u9891", "https://www.bilibili.com/video/BV1LaK166E9g/", "/images/video/video-09.jpg"],
  ["bilibili-video-10", "\u4eba\u7269\u5fae\u8868\u60c5\u7ec3\u4e60", "https://www.bilibili.com/video/BV1ReK16ME4o/", "/images/video/video-10.jpg"],
  ["bilibili-video-11", "\u4eba\u7269\u5fae\u8868\u60c5\u7ec3\u4e60", "https://www.bilibili.com/video/BV1DrK16YECK/", "/images/video/video-11.jpg"]
] satisfies Array<[string, string, string, string]>;

const videoProjects: Project[] = videoEntries.map(([id, title, videoUrl, image], index) => ({
  id,
  category: "video",
  title,
  image,
  description: `B\u7ad9\u89c6\u9891\u4f5c\u54c1 ${String(index + 1).padStart(2, "0")}\uff0c\u70b9\u51fb\u5361\u7247\u8df3\u8f6c\u5230\u539f\u89c6\u9891\u3002`,
  videoUrl
}));

const appProjects: Project[] = [
  {
    id: "portfolio-app-01",
    category: "mobile-app",
    title: "\u4eba\u683c\u6d4b\u8bd5 App",
    image: "/images/personality-app/cover.png",
    description: "\u4eba\u683c\u6d4b\u8bd5\u9879\u76ee\uff0c\u7535\u8111\u548c\u624b\u673a\u90fd\u53ef\u4ee5\u70b9\u51fb\u7f51\u9875\u67e5\u770b\u76f4\u63a5\u4f53\u9a8c\uff0cAndroid \u624b\u673a\u4e5f\u53ef\u4e0b\u8f7d APK \u5b89\u88c5\u5305\u3002",
    websiteUrl: "/personality-test",
    downloadUrl: "/downloads/wangfei-app.apk"
  }
];

export const categories: Category[] = [
  {
    slug: "poster-design",
    number: "01",
    name: zh.poster,
    cnName: zh.poster,
    image: "/images/poster/poster-01.png",
    description: "\u5546\u4e1a\u6d77\u62a5\u3001\u6d3b\u52a8\u89c6\u89c9\u3001\u4e3b\u9898\u753b\u9762\u4e0e\u793e\u5a92\u4f20\u64ad\u8bbe\u8ba1\u3002"
  },
  {
    slug: "layout-design",
    number: "02",
    name: zh.banner,
    cnName: zh.banner,
    image: "/images/banner/banner-01.webp",
    description: "\u6d3b\u52a8\u9996\u5c4f\u3001\u7535\u5546 banner\u3001\u4fe1\u606f\u6d41\u5e7f\u544a\u4e0e\u8fd0\u8425\u89c6\u89c9\u8bbe\u8ba1\u3002"
  },
  {
    slug: "packaging-design",
    number: "03",
    name: zh.ip,
    cnName: zh.ip,
    image: "/images/ip/ip-01.png",
    description: "\u89d2\u8272\u5f62\u8c61\u3001IP\u8bbe\u5b9a\u3001\u89c6\u89c9\u5ef6\u5c55\u4e0e\u4f20\u64ad\u8d44\u4ea7\u8bbe\u8ba1\u3002"
  },
  {
    slug: "brand-design",
    number: "04",
    name: zh.icon,
    cnName: zh.icon,
    image: "/images/icons/icon-01.png",
    description: "\u56fe\u6807\u9020\u578b\u3001\u8bc6\u522b\u7b26\u53f7\u3001\u5e94\u7528\u5ef6\u5c55\u4e0e\u89c6\u89c9\u7cfb\u7edf\u8bbe\u8ba1\u3002"
  },
  {
    slug: "ui-design",
    number: "05",
    name: zh.product,
    cnName: zh.product,
    image: "/images/product-detail/product-01.png",
    description: "\u4ea7\u54c1\u4e3b\u56fe\u3001\u8be6\u60c5\u9875\u7ed3\u6784\u3001\u5546\u4e1a\u8f6c\u5316\u753b\u9762\u4e0e\u8fd0\u8425\u7269\u6599\u8bbe\u8ba1\u3002"
  },
  {
    slug: "ip-design",
    number: "06",
    name: zh.drama,
    cnName: zh.drama,
    image: "/images/ai-drama/ai-drama-01.png",
    description: "\u89d2\u8272\u8bbe\u5b9a\u3001\u573a\u666f\u8bbe\u5b9a\u3001\u5206\u955c\u6c1b\u56f4\u4e0eAI\u77ed\u5267\u89c6\u89c9\u5f00\u53d1\u3002"
  },
  {
    slug: "vd-design",
    number: "07",
    name: zh.launch,
    cnName: zh.launch,
    image: "/images/app-launch/app-launch-13.png",
    description: "\u542f\u52a8\u9875\u3001\u5f15\u5bfc\u9875\u3001\u6d3b\u52a8\u843d\u5730\u9875\u4e0e\u79fb\u52a8\u7aef\u9996\u5c4f\u89c6\u89c9\u8bbe\u8ba1\u3002"
  },
  {
    slug: "banner-design",
    number: "08",
    name: zh.other,
    cnName: zh.other,
    image: "/images/other-design/other-01.webp",
    description: "\u591a\u7c7b\u578b\u89c6\u89c9\u9700\u6c42\u3001\u8fd0\u8425\u7269\u6599\u3001\u521b\u610f\u5b9e\u9a8c\u4e0e\u7efc\u5408\u8bbe\u8ba1\u3002"
  },
  {
    slug: "video",
    number: "09",
    name: zh.video,
    cnName: zh.video,
    image: "/images/categories/video.jpg",
    description: "AI\u771f\u4eba\u89c6\u9891\u3001AI\u52a8\u6f2b\u77ed\u7247\u3001\u53e3\u64ad\u5185\u5bb9\u4e0e\u5f71\u50cf\u89c6\u89c9\u5236\u4f5c\u3002"
  },
  {
    slug: "mobile-app",
    number: "10",
    name: zh.app,
    cnName: "\u4eba\u683c\u6d4b\u8bd5",
    image: "/images/personality-app/cover.png",
    description: "\u4eba\u683c\u6d4b\u8bd5 App \u9879\u76ee\u5c55\u793a\uff0c\u63d0\u4f9b\u7f51\u9875\u67e5\u770b\u4e0e APK \u624b\u673a\u4e0b\u8f7d\u5165\u53e3\u3002"
  }
];

export const projects: Project[] = [
  ...posterProjects,
  ...bannerProjects,
  ...ipProjects,
  ...iconProjects,
  ...productProjects,
  ...aiDramaProjects,
  ...appLaunchProjects,
  ...otherDesignProjects,
  ...videoProjects,
  ...appProjects
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getProjectsByCategory(slug: string) {
  return projects.filter((project) => project.category === slug);
}
