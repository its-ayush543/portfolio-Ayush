"use client";

import { Outline } from "@astryxdesign/core/Outline";

/** Links to each part of a project page, marking the one being read. */
export function PageOutline({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  return (
    <Outline
      label="On this page"
      offset={104}
      items={items.map((item) => ({ ...item, level: 1 }))}
    />
  );
}
