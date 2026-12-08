import { notFound } from "next/navigation";
import { WritingIndex, writingDescription } from "@/components/writing-index";
import { writingPageCount, writingPageUrl } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ number: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from(
    { length: Math.max(0, writingPageCount() - 1) },
    (_, index) => ({ number: String(index + 2) }),
  );
}

export async function generateMetadata({ params }: Props) {
  const page = Number((await params).number);
  return pageMetadata(
    writingPageUrl(page),
    `Writing - page ${page}`,
    writingDescription,
  );
}

export default async function WritingPageNumber({ params }: Props) {
  const { number } = await params;
  const page = Number(number);
  if (!Number.isInteger(page) || page < 2 || page > writingPageCount())
    notFound();
  return <WritingIndex page={page} />;
}
