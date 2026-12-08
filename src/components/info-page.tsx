import { getInfoPage } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export function infoMetadata(slug: string) {
  const page = getInfoPage(slug);
  return pageMetadata(`/${slug}`, page.title, page.description);
}

export function InfoPage({ slug }: { slug: string }) {
  return <div dangerouslySetInnerHTML={{ __html: getInfoPage(slug).html }} />;
}
