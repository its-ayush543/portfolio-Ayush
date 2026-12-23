import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/app/content";
import { ExtractionChart } from "@/components/extraction-chart";
import { PaymentDemo } from "@/components/payment-demo";
import { ProjectLink } from "@/components/project-link";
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
    <main id="main" className="wrap pb-24 pt-12 lg:pb-32 lg:pt-24">
      <h1 className="display max-w-[60rem] text-[clamp(2.6rem,6.4vw,5rem)]">
        {project.name}
      </h1>
      <p className="mt-6 max-w-[40rem] text-xl leading-relaxed text-soft">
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
          <div className="split">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              sizes="(min-width: 768px) 42rem, 100vw"
              placeholder="blur"
              priority
              className="w-full max-w-[42rem] rounded-xl border border-line lg:col-start-2"
              style={{ viewTransitionName: `shot-${project.slug}` }}
            />
          </div>
        )}
        {project.evidence === "tests" && (
          <>
            <div className="rounded-xl bg-panel p-5 sm:p-8">
              <TestMap run={await latestRun()} />
            </div>
            <section className="split mt-24">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 className="heading">Try to break it</h2>
                <p className="mt-3 max-w-[30rem] text-soft">
                  Pick a bad payment and see which checks run. Then remove the
                  rules and watch the checks fail.
                </p>
                <p className="mt-3 max-w-[30rem] text-soft">
                  This copy runs in your browser with made-up accounts. It
                  follows the same rules as the Python service.
                </p>
              </div>
              <PaymentDemo />
            </section>
          </>
        )}
        {project.evidence === "chart" && (
          <div className="max-w-[52rem]">
            <ExtractionChart />
          </div>
        )}
      </div>

      <div className="mt-24 space-y-16">
        {project.story.map((part) => (
          <section key={part.heading} className="split gap-y-3">
            <h2 className="heading">{part.heading}</h2>
            <div className="max-w-[37rem] space-y-5">
              {part.body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </section>
        ))}
        <section className="split gap-y-3">
          <h2 className="heading">Built with</h2>
          <p className="max-w-[37rem]">{project.stack.join(", ")}</p>
        </section>
      </div>

      <nav
        aria-label="More projects"
        className="mt-24 flex flex-wrap justify-between gap-x-10 gap-y-2"
      >
        <ProjectLink className="link py-2" href={`/projects/${next.slug}`}>
          Next: {next.name}
        </ProjectLink>
        <ProjectLink className="link py-2" href="/#work">
          All projects
        </ProjectLink>
      </nav>
    </main>
  );
}
