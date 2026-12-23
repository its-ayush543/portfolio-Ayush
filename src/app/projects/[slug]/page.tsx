import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/app/content";
import { ExtractionChart } from "@/components/extraction-chart";
import { PaymentDemo } from "@/components/payment-demo";
import { TestMap } from "@/components/test-map";
import { latestRun } from "@/lib/ci";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: { title: project.name, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <main id="main" className="wrap pb-24 pt-10 lg:pt-16">
      <h1 className="display max-w-[60rem] text-[clamp(2.6rem,7vw,6rem)]">
        {project.name}
      </h1>
      <p className="mt-6 max-w-[44rem] text-xl leading-normal text-soft lg:text-2xl">
        {project.summary}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {project.live && (
          <a className="btn" href={project.live.href}>
            {project.live.label}
          </a>
        )}
        <a className={project.live ? "btn-quiet" : "btn"} href={project.github}>
          View the code
        </a>
      </div>

      <div className="mt-16">
        {project.image && (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            sizes="(min-width: 768px) 46rem, 100vw"
            placeholder="blur"
            priority
            className="w-full max-w-[46rem] rounded-2xl border border-line"
          />
        )}
        {project.evidence === "tests" && (
          <>
            <div className="rounded-2xl bg-panel p-6 sm:p-10">
              <TestMap run={await latestRun()} />
            </div>
            <section className="mt-20 grid items-start gap-x-16 gap-y-8 lg:grid-cols-[1fr_minmax(0,40rem)]">
              <div className="lg:sticky lg:top-28">
                <h2 className="heading">Try to break it</h2>
                <p className="mt-5 max-w-[30rem] text-xl leading-normal text-soft">
                  Pick a bad payment and see which checks run. Then remove the
                  rules and watch the checks fail.
                </p>
                <p className="mt-4 max-w-[30rem] text-soft">
                  This copy runs in your browser with made-up accounts. It
                  follows the same rules as the Python service.
                </p>
              </div>
              <PaymentDemo />
            </section>
          </>
        )}
        {project.evidence === "chart" && (
          <div className="max-w-[56rem]">
            <ExtractionChart />
          </div>
        )}
      </div>

      <div className="mt-20 space-y-14">
        {project.story.map((part) => (
          <section
            key={part.heading}
            className="grid gap-x-16 gap-y-4 lg:grid-cols-[1fr_2fr]"
          >
            <h2 className="text-3xl font-bold">{part.heading}</h2>
            <div className="max-w-[42rem] space-y-5 text-lg">
              {part.body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </section>
        ))}
        <section className="grid gap-x-16 gap-y-4 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl font-bold">Built with</h2>
          <p className="max-w-[42rem] text-lg">{project.stack.join(", ")}</p>
        </section>
      </div>

      <nav
        aria-label="More projects"
        className="mt-24 flex flex-wrap gap-x-10 gap-y-2 text-xl"
      >
        <Link className="link py-2" href={`/projects/${next.slug}`}>
          Next: {next.name}
        </Link>
        <Link className="link py-2" href="/#work">
          All projects
        </Link>
      </nav>
    </main>
  );
}
