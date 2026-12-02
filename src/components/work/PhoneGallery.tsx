import Image from "next/image";
import type { ProjectImage } from "@/content/projects";
import { cx } from "@/lib/cx";

type PhoneGalleryProps = {
  images: ProjectImage[];
  columns?: 3 | 4;
  className?: string;
};

const columnClasses = {
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

export default function PhoneGallery({ images, columns = 4, className }: PhoneGalleryProps) {
  return (
    <ul className={cx("grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-6 lg:gap-10", columnClasses[columns], className)}>
      {images.map((image) => (
        <li key={image.src}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 640px) 22vw, 45vw"
            className="mx-auto w-full max-w-[260px] drop-shadow-[0_24px_32px_rgba(0,0,0,0.45)]"
          />
        </li>
      ))}
    </ul>
  );
}
