import Image from "next/image";
import type { ProjectImage } from "@/content/projects";
import { cx } from "@/lib/cx";

type PhoneGalleryProps = {
  images: ProjectImage[];
  className?: string;
};

export default function PhoneGallery({ images, className }: PhoneGalleryProps) {
  return (
    <ul className={cx("grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-6 lg:gap-10", className)}>
      {images.map((image) => (
        <li key={image.src}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 640px) 22vw, 45vw"
            className="mx-auto w-full max-w-[260px] drop-shadow-[0_20px_28px_rgba(0,0,0,0.35)]"
          />
        </li>
      ))}
    </ul>
  );
}
