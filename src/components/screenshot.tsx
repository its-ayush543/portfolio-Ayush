"use client";

import { Maximize2 } from "lucide-react";
import dynamic from "next/dynamic";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

/** The viewer loads the first time a screenshot is opened. */
const Lightbox = dynamic(() =>
  import("@astryxdesign/core/Lightbox").then((module) => module.Lightbox)
);

/** A small screenshot that opens at full size. */
export function Screenshot({
  name,
  image,
  sizes,
  priority,
  className = "",
  imageClassName = "",
}: {
  name: string;
  image: { src: StaticImageData; alt: string };
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`shot group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line ${className}`}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          sizes={sizes}
          placeholder="blur"
          priority={priority}
          className={`w-full ${imageClassName}`}
        />
        <span className="sr-only">. Enlarge the {name} screenshot</span>
        <span
          aria-hidden
          className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-lg bg-[#111416] text-[#f0f3f3]"
        >
          <Maximize2 className="size-[1.1rem]" />
        </span>
      </button>
      {loaded && (
        <Lightbox
          isOpen={open}
          onOpenChange={setOpen}
          hasZoom
          media={{ src: image.src.src, alt: image.alt }}
        />
      )}
    </>
  );
}
