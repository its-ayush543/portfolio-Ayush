import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  ALSO,
  EXPERIENCE,
  PROFILE,
  type Project,
  SKILLS,
  getProject,
} from "@/app/content";
import { AgreementLines } from "@/components/agreement-lines";
import { CopyEmail } from "@/components/copy-email";
import { DoublePay } from "@/components/double-pay";
import { ProjectLink } from "@/components/project-link";
import { RunStatus } from "@/components/test-map";
import { latestRun } from "@/lib/ci";

const testing = getProject("payments-qa-framework")!;
const extraction = getProject("model-extraction-attack")!;

const SENTENCES = ["I’m Ayush.", "I test banking software."];
const FIRST = SENTENCES[0].split(" ").length;

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

function Work({
  project,
  title,
  children,
  visual,
}: {
  project: Project;
  title: string;
  children: ReactNode;
  visual: ReactNode;
}) {
  return (
    <article className="split">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h3 className="heading">{title}</h3>
        <div className="mt-3 max-w-[34rem] space-y-3 text-soft">{children}</div>
        <p className="mt-3 flex flex-wrap gap-x-6 lg:flex-col lg:items-start">
          <ProjectLink className="link py-2" href={`/projects/${project.slug}`}>
            {project.read}
          </ProjectLink>
          {project.live && (
            <a className="link py-2" href={project.live.href}>
              {project.live.label}
            </a>
          )}
        </p>
      </div>
      {visual}
    </article>
  );
}

function Shot({ project }: { project: Project }) {
  return (
    <ProjectLink
      href={`/projects/${project.slug}`}
      className="block max-w-[31rem] self-start"
      tabIndex={-1}
      aria-hidden
    >
      <Image
        src={project.image!.src}
        alt=""
        sizes="(min-width: 640px) 31rem, 100vw"
        placeholder="blur"
        className="uncover max-h-[17.5rem] w-full rounded-xl border border-line object-cover object-top"
        style={{ viewTransitionName: `shot-${project.slug}` }}
      />
    </ProjectLink>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="wrap pb-28 lg:pb-40"
    >
      <h2
        id={`${id}-title`}
        className="display border-t border-line pb-12 pt-6 text-4xl lg:pb-16"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function Page() {
  const run = await latestRun();

  return (
    <main id="main">
      <section className="wrap pb-28 pt-16 sm:pt-24 lg:pb-40 lg:pt-32">
        <h1 className="display text-[clamp(2.6rem,7.2vw,5.75rem)]">
          {SENTENCES.map((sentence, line) => (
            <span
              key={sentence}
              className={`block ${line ? "text-accent" : ""}`}
            >
              {sentence.split(" ").map((word, index) => (
                <span key={index}>
                  <span className="word" style={delay(line * FIRST + index)}>
                    {word}
                  </span>{" "}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="split mt-12 gap-y-14 lg:mt-20">
          <div
            className="after-words max-w-[36rem] lg:col-start-2 lg:row-start-1"
            style={delay(0)}
          >
            <p className="text-xl leading-relaxed">
              I’m a Junior Analyst at FNZ in Gurugram. I check that bank
              integrations work, and I’m moving into test automation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn" href={`mailto:${PROFILE.email}`}>
                Email me
              </a>
              <a className="btn-quiet" href={PROFILE.cv}>
                Read my CV
              </a>
            </div>
          </div>
          <dl
            className="after-words flex gap-x-12 gap-y-7 lg:row-start-1 lg:flex-col"
            style={delay(1)}
          >
            {[
              ["200+", "test cases written or updated"],
              ["70+", "defects raised"],
            ].map(([value, label]) => (
              <div key={label} className="flex max-w-[11rem] flex-col">
                <dt className="order-last mt-1.5 leading-snug text-soft">
                  {label}
                </dt>
                <dd className="display text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section id="work" title="Work">
        <div className="space-y-24 lg:space-y-28">
          <Work
            project={testing}
            title="Turning my manual checks into automated tests"
            visual={
              <div>
                <DoublePay />
                <RunStatus run={run} />
              </div>
            }
          >
            <p>
              28 tests cover a payments service on every code change. Three more
              check my live sites each day.
            </p>
            <p>
              Here is one of them: a double-click on Pay should only charge the
              customer once.
            </p>
          </Work>

          <Work
            project={getProject("unshuffle")!}
            title="Unshuffle sorts your liked songs by mood"
            visual={<Shot project={getProject("unshuffle")!} />}
          >
            <p>
              It reads your Spotify library, labels every song with AI and
              suggests playlists like “3am overthinking club”.
            </p>
          </Work>

          <Work
            project={extraction}
            title="Copying an AI model by asking it questions"
            visual={<AgreementLines />}
          >
            <p>
              At DRDO I simulated an attack on a face-recognition model. After
              3,000 questions, my copies agreed with it more than 99% of the
              time.
            </p>
          </Work>

          {["interview-edge", "languify"].map((slug) => {
            const project = getProject(slug)!;
            return (
              <Work
                key={slug}
                project={project}
                title={project.name}
                visual={<Shot project={project} />}
              >
                <p>{project.summary}</p>
              </Work>
            );
          })}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <div className="space-y-20">
          {EXPERIENCE.map((job) => (
            <article key={job.company} className="split">
              <div>
                <h3 className="heading">{job.company}</h3>
                <p className="mt-1 text-soft">{job.meta}</p>
              </div>
              <div className="max-w-[37rem]">
                <p className="text-xl leading-relaxed">{job.intro}</p>
                {job.roles.map((role) => (
                  <div key={role.title} className="mt-10">
                    <h4 className="flex flex-wrap items-baseline justify-between gap-x-6 font-medium">
                      {role.title}
                      <span className="font-normal text-soft">
                        {role.dates}
                      </span>
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-soft">
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="space-y-10">
          {SKILLS.map((skill) => (
            <div key={skill.group} className="split gap-y-1">
              <dt className="font-medium">{skill.group}</dt>
              <dd className="max-w-[37rem]">
                {skill.items}
                <span className="mt-1 flex flex-wrap gap-x-5 text-soft">
                  <span className="py-1">Used at</span>
                  {skill.used.map((place) => (
                    <Link
                      key={place.label}
                      className="link py-1 font-normal"
                      href={place.href}
                    >
                      {place.label}
                    </Link>
                  ))}
                </span>
              </dd>
            </div>
          ))}
          <div className="split gap-y-1">
            <dt className="font-medium">Also</dt>
            <dd>{ALSO}</dd>
          </div>
        </dl>
      </Section>

      <Section id="education" title="Education and awards">
        <div className="space-y-10">
          <div className="split gap-y-1">
            <p className="text-soft">2022 to 2026</p>
            <div className="max-w-[37rem]">
              <h3 className="font-medium">
                BTech, Artificial Intelligence and Data Science
              </h3>
              <p className="mt-1 text-soft">
                Bhagwan Parshuram Institute of Technology (GGSIPU), CGPA 8.9. I
                started in electronics and moved to AI after the second
                semester.
              </p>
            </div>
          </div>
          <div className="split gap-y-1">
            <p className="text-soft">2nd prize</p>
            <div className="max-w-[37rem]">
              <h3 className="font-medium">NameSpace Hackathon</h3>
              <p className="mt-1 text-soft">
                More than 1,000 teams took part across India. Four of us built
                Coincentrate, a focus-tracking app.
              </p>
            </div>
          </div>
          <div className="split gap-y-1">
            <p className="text-soft">Certificates</p>
            <p>HackerRank, in Java and React</p>
          </div>
        </div>
      </Section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="wrap pb-24 lg:pb-32"
      >
        <div className="border-t border-line pt-16 lg:pt-24">
          <h2
            id="contact-title"
            className="display max-w-[54rem] text-[clamp(2.4rem,6vw,4.75rem)]"
          >
            Need someone who finds the bug first?
          </h2>
          <div className="split mt-10 lg:mt-16">
            <p className="flex flex-wrap gap-x-7 lg:flex-col lg:items-start">
              {[
                ["LinkedIn", PROFILE.linkedin],
                ["GitHub", PROFILE.github],
                ["Coding profile", PROFILE.coding],
                ["CV (PDF)", PROFILE.cv],
              ].map(([label, href]) => (
                <a key={label} className="link py-2" href={href}>
                  {label}
                </a>
              ))}
            </p>
            <div className="max-lg:order-first">
              <p className="max-w-[36rem] text-xl leading-relaxed">
                Email me about testing or test automation roles. I usually reply
                within 24 hours.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn" href={`mailto:${PROFILE.email}`}>
                  Email me
                </a>
                <CopyEmail email={PROFILE.email} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
