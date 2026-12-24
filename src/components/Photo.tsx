import Image from "next/image";
import type { Photo as PhotoData } from "@/lib/content";
import { basePath } from "@/lib/site";

/** Fills its parent box, which sets the shape (for example `aspect-[4/5]`). */
export function Photo({
  photo,
  className = "",
  priority = false,
}: {
  photo: PhotoData;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      <Image
        src={basePath + photo.src}
        alt={photo.alt}
        fill
        preload={priority}
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
    </div>
  );
}
