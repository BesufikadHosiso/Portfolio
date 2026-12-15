import Image from "next/image";
import type { Portrait } from "@/data/photos";

type PortfolioImageProps = {
  image: Portrait;
  initials: string;
};

export function PortfolioImage({ image, initials }: PortfolioImageProps) {
  return (
    <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl border border-border bg-surface-muted shadow-card">
      {image.src ? (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={image.sizes}
            priority={image.priority}
            className="object-cover"
            style={{ objectPosition: image.objectPosition }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-accent/10 mix-blend-multiply"
          />
        </>
      ) : (
        <div role="img" aria-label={image.alt} className="flex h-full w-full items-center justify-center bg-accent-soft">
          <span className="font-mono text-6xl tracking-tight text-text">{initials}</span>
        </div>
      )}
    </div>
  );
}
