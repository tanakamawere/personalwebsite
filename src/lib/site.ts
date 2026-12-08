import type { Metadata } from "next";

export const site = {
  url: "https://tanakamawere.com",
  name: "Tanaka Mawere",
  description:
    "Tanaka Mawere is a Zimbabwean medical doctor, software developer, entrepreneur and musician based in Harare, Zimbabwe.",
  homePhoto: "/assets/img/profile_picture.jpg",
  aboutPhoto: "/assets/img/about_image.jpg",
  location: "Harare, Zimbabwe",
  email: "tanaka@tanakamawere.co.zw",
  youtubeUrl: "https://www.youtube.com/@tanakamawere",
  skills: [
    "Full-Stack Development",
    "Medical Tech",
    ".NET Development",
    "Web Applications",
  ],
  social: [
    ["GitHub", "https://github.com/tanakamawere"],
    ["Instagram", "https://www.instagram.com/tan.akamawere/"],
    ["X", "https://x.com/tanaka_mawere"],
    ["WhatsApp", "https://wa.me/263785468923"],
  ],
};

export const isPreview =
  process.env.CONTEXT === "deploy-preview" ||
  process.env.CONTEXT === "branch-deploy";

export function pageMetadata(
  path: string,
  title: string,
  description = site.description,
  image = site.homePhoto,
): Metadata {
  const fullTitle = path === "/" ? title : `${title} - ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
