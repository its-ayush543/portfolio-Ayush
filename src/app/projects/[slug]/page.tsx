import type { Metadata } from "next";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/app/content";
import { ExtractionChart, PaymentDemo, TestSamples } from "@/components/later";
import { PageOutline } from "@/components/page-outline";
import { Screenshot } from "@/components/screenshot";
import { TestMap } from "@/components/test-map";
import { latestRun } from "@/lib/ci";

interface Props {
  params: Promise<{ slug: string }>;
}

const anchor = (heading: string) => heading.toLowerCase().replaceAll(" ", "-");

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
  const tests = project.evidence === "tests";
  const parts = [
    ...(tests
      ? [
          { id: "tests", label: "The tests" },
          { id: "break-it", label: "Try to break it" },
        ]
      : []),
    ...project.story.map(({ heading }) => ({
      id: anchor(heading),
      label: heading,
    })),
  ];

  return (
    <main id="main" className="wrap pb-24 pt-6 lg:pt-10">
      <p>
        <Link href="/#work" color="secondary">
          All projects
        </Link>
      </p>

      <Heading
        level={1}
        className="display mt-8 max-w-[60rem] text-[clamp(2.6rem,7vw,6rem)]"
      >
        {project.name}
      </Heading>
      <p className="lead mt-6 max-w-[44rem] lg:text-2xl">{project.summary}</p>
      <div className="mt-8 grid gap-3 sm:flex">
        {project.live && (
          <Button
            size="lg"
            variant="primary"
            label={project.live.label}
            href={project.live.href}
          />
        )}
        {project.github && (
          <Button
            size="lg"
            variant={project.live ? "secondary" : "primary"}
            label="View the code"
            href={project.github}
          />
        )}
      </div>
      <p className="mt-6 max-w-[44rem] text-soft">
        Built with {project.stack.join(", ")}
      </p>

      {project.image && (
        <Screenshot
          name={project.name}
          image={project.image}
          sizes="(min-width: 768px) 46rem, 100vw"
          priority
          className="mt-14 max-w-[46rem]"
        />
      )}
      {project.evidence === "chart" && (
        <div className="mt-14 max-w-[56rem]">
          <ExtractionChart />
        </div>
      )}

      <div
        className={`mt-20 ${parts.length > 1 ? "grid gap-x-16 lg:grid-cols-[13rem_minmax(0,1fr)]" : ""}`}
      >
        {parts.length > 1 && (
          <aside className="sticky top-28 hidden self-start lg:block">
            <PageOutline items={parts} />
          </aside>
        )}
        <div className="min-w-0 space-y-20">
          {tests && (
            <>
              <section aria-labelledby="tests">
                <Heading level={2} id="tests" className="heading">
                  The tests
                </Heading>
                <div className="mt-10">
                  <TestMap run={await latestRun()} />
                </div>
                <Heading level={3} className="mt-14 text-2xl font-bold">
                  One from each part
                </Heading>
                <div className="mt-5">
                  <TestSamples />
                </div>
              </section>
              <section aria-labelledby="break-it">
                <Heading level={2} id="break-it" className="heading">
                  Try to break it
                </Heading>
                <p className="lead mt-5 max-w-[42rem]">
                  Pick a bad payment and see which checks run. Then remove the
                  rules and watch the checks fail.
                </p>
                <p className="mt-3 max-w-[42rem] text-soft">
                  This copy runs in your browser with made-up accounts. It
                  follows the same rules as the Python service.
                </p>
                <div className="mt-8 max-w-[44rem]">
                  <PaymentDemo />
                </div>
              </section>
            </>
          )}
          {project.story.map((part) => (
            <section key={part.heading} aria-labelledby={anchor(part.heading)}>
              <Heading
                level={2}
                id={anchor(part.heading)}
                className="text-3xl font-bold"
              >
                {part.heading}
              </Heading>
              <div className="mt-4 max-w-[42rem] space-y-5 text-lg">
                {part.body.map((text) => (
                  <p key={text} className="text-lg">
                    {text}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <nav
        aria-label="More projects"
        className="mt-24 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-5 border-t border-line pt-8"
      >
        <p>
          <span className="block text-soft">Next project</span>
          <NextLink
            href={`/projects/${next.slug}`}
            className="display mt-2 block text-4xl underline decoration-transparent decoration-4 underline-offset-8 transition-colors hover:decoration-pass"
          >
            {next.name}
          </NextLink>
        </p>
      </nav>
    </main>
  );
}
