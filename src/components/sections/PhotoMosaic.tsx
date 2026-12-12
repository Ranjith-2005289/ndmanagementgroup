import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

/** Up to three authentic photographs in an offset layout. */
export function PhotoMosaic({ photos }: { photos: ProjectImage[] }) {
  const [main, ...rest] = photos;
  if (!main) return null;
  return (
    <div className="grid grid-cols-6 gap-4">
      <div className="relative col-span-6 aspect-4/3 overflow-hidden rounded-lg sm:col-span-4 sm:row-span-2">
        <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
      </div>
      {rest.slice(0, 2).map((photo) => (
        <div key={photo.src} className="relative col-span-3 aspect-square overflow-hidden rounded-lg sm:col-span-2">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 17vw, 45vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}
