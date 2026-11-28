import Image from "next/image";
import type { GuideImage } from "@/types";

type GuideScreenshotProps = {
  image: GuideImage;
};

export function GuideScreenshot({ image }: GuideScreenshotProps) {
  return (
    <a
      href={image.src}
      target="_blank"
      rel="noreferrer"
      className="block overflow-hidden rounded-2xl border border-border bg-muted transition-shadow hover:shadow-card"
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="h-auto w-full"
      />
    </a>
  );
}
