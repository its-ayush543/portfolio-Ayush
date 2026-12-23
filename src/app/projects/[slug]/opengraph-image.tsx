import { getProject } from "@/app/content";
import { shareImage } from "@/lib/share-image";

export const alt = "Project by Ayush";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug)!;
  return shareImage("A project by Ayush", [project.name], project.highlight);
}
