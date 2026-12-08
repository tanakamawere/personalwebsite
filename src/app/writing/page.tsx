import { WritingIndex, writingDescription } from "@/components/writing-index";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/writing", "Writing", writingDescription);

export default function WritingPage() {
  return <WritingIndex page={1} />;
}
