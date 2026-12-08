import Image from "next/image";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/music", "Music");

export default function MusicPage() {
  return (
    <div className="music-placeholder">
      <h1 className="visually-hidden">Music</h1>
      <Image
        src="/assets/img/under-construction.jpg"
        alt="Under Construction"
        width={640}
        height={420}
        sizes="(max-width: 640px) 100vw, 640px"
      />
      <p>
        <strong>This page is still under construction.</strong>
      </p>
    </div>
  );
}
