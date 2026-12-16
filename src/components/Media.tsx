import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { MediaItem } from "@/lib/media";

export function mediaExists(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

function Placeholder({ item, kind, className = "" }: { item: MediaItem; kind: "photo" | "video"; className?: string }) {
  return (
    <div
      className={`placeholder-board relative flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-white/85 ${className}`}
    >
      {kind === "video" ? (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M10 8.5v7l6-3.5z" fill="currentColor" />
        </svg>
      ) : (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="m21 16-5-5-8 8" />
        </svg>
      )}
      <span className="text-sm font-semibold">{item.label}</span>
      <code className="rounded bg-black/25 px-2 py-0.5 text-[11px] text-white/70">public{item.src}</code>
    </div>
  );
}

/** A photo from /public, or a placeholder showing exactly where to put it. */
export function Photo({
  item,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  priority = false,
}: {
  item: MediaItem;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: item.ratio }}>
      {mediaExists(item.src) ? (
        <Image src={item.src} alt={item.label} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <Placeholder item={item} kind="photo" />
      )}
    </div>
  );
}

/** A video from /public, a YouTube video, or a placeholder. */
export function Video({
  item,
  youtubeId,
  poster,
  className = "",
}: {
  item: MediaItem;
  youtubeId?: string | null;
  poster?: MediaItem;
  className?: string;
}) {
  const posterSrc = poster && mediaExists(poster.src) ? poster.src : undefined;
  return (
    <div className={`relative overflow-hidden bg-navy-900 ${className}`} style={{ aspectRatio: item.ratio }}>
      {youtubeId ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
          title={item.label}
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : mediaExists(item.src) ? (
        <video className="absolute inset-0 h-full w-full object-cover" controls preload="metadata" poster={posterSrc} playsInline>
          <source src={item.src} type="video/mp4" />
        </video>
      ) : (
        <Placeholder item={item} kind="video" />
      )}
    </div>
  );
}
