import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { Link } from "@astryxdesign/core/Link";
import {
  ALSO,
  EXPERIENCE,
  PROFILE,
  type Project,
  SKILLS,
  getProject,
} from "@/app/content";
import { CopyEmail } from "@/components/copy-email";
import { DoublePay, ExtractionChart } from "@/components/later";
import { Screenshot } from "@/components/screenshot";
import { TestMap } from "@/components/test-map";
import { latestRun } from "@/lib/ci";

const testing = getProject("payments-qa-framework")!;
const unshuffle = getProject("unshuffle")!;
const julley = getProject("julley")!;
const extraction = getProject("model-extraction-attack")!;
const interview = getProject("interview-edge")!;
const languify = getProject("languify")!;

function Links({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap gap-x-7 gap-y-3">
      <Link hasUnderline href={`/projects/${project.slug}`}>
        {project.read}
      </Link>
      {project.live && (
        <Link hasUnderline href={project.live.href}>
          {project.live.label}
        </Link>
      )}
    </p>
  );
}

export default async function Page() {
  const run = await latestRun();

  return (
    <main id="main">
      <section className="grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col justify-center px-5 pb-16 pt-10 sm:px-8 lg:py-16 lg:pl-[max(3rem,calc(50vw-39rem))] lg:pr-14">
          <Heading
            level={1}
            className="display text-[clamp(2.75rem,6.3vw,6.25rem)]"
          >
            <span className="block">I’m Ayush. </span>I test banking software.
          </Heading>
          <p className="mt-7 max-w-[36rem] lead">
            I’m a Junior Analyst at FNZ in Gurugram. I check that bank
            integrations work, and I’m moving into test automation.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button
              size="lg"
              variant="primary"
              label="Email me"
              href={`mailto:${PROFILE.email}`}
            />
            <Button size="lg" label="Read my CV" href={PROFILE.cv} />
          </div>
        </div>
        <div className="flex flex-col justify-center gap-12 night bg-hero px-5 py-16 sm:px-8 lg:gap-16 lg:px-14">
          <p>
            <span className="display block text-[clamp(5rem,10vw,9.5rem)] leading-[0.85]">
              200+
            </span>
            <span className="mt-4 block max-w-[24rem] text-xl leading-snug">
              test cases written or updated at FNZ
            </span>
          </p>
          <p>
            <span className="display block text-[clamp(5rem,10vw,9.5rem)] leading-[0.85]">
              70+
            </span>
            <span className="mt-4 block max-w-[24rem] text-xl leading-snug">
              defects raised, including issues where data wasn’t reaching the
              client
            </span>
          </p>
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="automation"
        className="wrap py-24 lg:py-32"
      >
        <div className="max-w-[46rem]">
          <Heading level={2} id="automation" className="heading">
            I’m turning my manual checks into automated tests
          </Heading>
          <p className="mt-6 lead">
            28 tests cover a payments service on every code change. Three more
            check my live sites each day.
          </p>
        </div>
        <div className="mt-12">
          <DoublePay />
        </div>
        <div className="mt-20">
          <TestMap run={run} />
          <div className="mt-6">
            <Links project={testing} />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="unshuffle"
        className="night overflow-hidden bg-[#0b0c0d]"
      >
        <div className="wrap grid items-center gap-x-16 gap-y-10 py-20 lg:grid-cols-[1fr_1.3fr] lg:py-24">
          <div>
            <Heading level={2} id="unshuffle" className="heading">
              Unshuffle sorts your liked songs by mood
            </Heading>
            <p className="mt-6 lead">
              It reads your Spotify library, labels every song with AI and
              suggests playlists like “3am overthinking club”.
            </p>
            <div className="mt-6">
              <Links project={unshuffle} />
            </div>
          </div>
          <Screenshot
            name="Unshuffle"
            image={unshuffle.image!}
            sizes="(min-width: 640px) 36rem, 100vw"
            className="max-w-[36rem] lg:justify-self-end"
            imageClassName="max-h-[21rem] object-cover object-top"
          />
        </div>
      </section>

      <section
        aria-labelledby="extraction"
        className="wrap grid items-start gap-x-16 gap-y-10 py-24 lg:grid-cols-[1fr_1.3fr] lg:py-32"
      >
        <div className="lg:sticky lg:top-28">
          <Heading level={2} id="extraction" className="heading">
            Copying an AI model by asking it questions
          </Heading>
          <p className="mt-6 lead">
            At DRDO I simulated an attack on a face-recognition model. After
            3,000 questions, my copies agreed with it more than 99% of the time.
          </p>
          <div className="mt-6">
            <Links project={extraction} />
          </div>
        </div>
        <ExtractionChart />
      </section>

      <section
        aria-labelledby="interview"
        className="wrap grid items-center gap-x-16 gap-y-10 pb-24 lg:grid-cols-[1.3fr_1fr] lg:pb-32"
      >
        <div className="lg:order-last">
          <Heading level={2} id="interview" className="heading">
            InterviewEdge runs mock interviews out loud
          </Heading>
          <p className="mt-6 lead">
            Pick a role, level and tech stack, then answer in a voice call. You
            get a score and written feedback in five areas.
          </p>
          <div className="mt-6">
            <Links project={interview} />
          </div>
        </div>
        <Screenshot
          name="InterviewEdge"
          image={interview.image!}
          sizes="(min-width: 640px) 41rem, 100vw"
          className="max-w-[41rem]"
          imageClassName="max-h-[21rem] object-cover object-top"
        />
      </section>

      <section aria-labelledby="more" className="wrap pb-24 lg:pb-32">
        <Heading level={2} id="more" className="heading">
          More things I’ve built
        </Heading>
        <div className="mt-12 grid max-w-[62rem] items-start gap-x-12 gap-y-14 sm:grid-cols-2">
          {[julley, languify].map((project) => (
            <article key={project.slug}>
              <Screenshot
                name={project.name}
                image={project.image!}
                sizes="(min-width: 640px) 29rem, 100vw"
                imageClassName="aspect-[2/1] object-cover object-top"
              />
              <Heading level={3} className="mt-6 text-2xl font-bold">
                {project === julley
                  ? `Side quest: ${project.name}`
                  : project.name}
              </Heading>
              <p className="mb-2 mt-2 max-w-[36rem] text-soft">
                {project.summary}
              </p>
              <Links project={project} />
            </article>
          ))}
        </div>
      </section>

      <section
        id="experience"
        aria-labelledby="experience-title"
        className="bg-panel"
      >
        <div className="wrap py-24 lg:py-32">
          <Heading level={2} id="experience-title" className="heading">
            Experience
          </Heading>
          <div className="mt-14 space-y-20">
            {EXPERIENCE.map((job) => (
              <article
                key={job.company}
                className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.7fr]"
              >
                <div>
                  <Heading level={3} className="text-3xl font-bold">
                    {job.company}
                  </Heading>
                  <p className="mt-1 text-soft">{job.meta}</p>
                  <p className="mt-4 max-w-[26rem]">{job.intro}</p>
                </div>
                <div className="space-y-9">
                  {job.roles.map((role) => (
                    <div key={role.title}>
                      <h4 className="flex flex-wrap items-baseline justify-between gap-x-6 text-xl font-bold">
                        {role.title}
                        <span className="text-base font-normal text-soft">
                          {role.dates}
                        </span>
                      </h4>
                      <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-control">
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
        </div>
      </section>

      <section
        id="skills"
        aria-labelledby="skills-title"
        className="wrap py-24 lg:py-32"
      >
        <Heading level={2} id="skills-title" className="heading">
          Skills, and where I used them
        </Heading>
        <dl className="mt-12 space-y-9">
          {SKILLS.map((skill) => (
            <div
              key={skill.group}
              className="grid gap-x-10 gap-y-1 lg:grid-cols-[14rem_1fr_20rem]"
            >
              <dt className="text-xl font-bold">{skill.group}</dt>
              <dd className="max-w-[38rem]">{skill.items}</dd>
              <dd className="flex flex-wrap content-start gap-x-5 lg:-mt-1">
                {skill.used.map((place) => (
                  <Link hasUnderline key={place.label} href={place.href}>
                    {place.label}
                  </Link>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-soft">{ALSO}</p>
      </section>

      <section
        aria-labelledby="education"
        className="wrap grid gap-x-16 gap-y-14 pb-24 lg:grid-cols-2 lg:pb-32"
      >
        <div>
          <Heading level={2} id="education" className="heading">
            Education
          </Heading>
          <Heading level={3} className="mt-8 text-xl font-bold">
            BTech, Artificial Intelligence and Data Science
          </Heading>
          <p className="mt-2 text-soft">
            Bhagwan Parshuram Institute of Technology (GGSIPU), 2022 to 2026.
            CGPA 8.9.
          </p>
          <p className="mt-3 text-soft">
            I started in electronics and moved to AI after the second semester.
          </p>
        </div>
        <div>
          <Heading level={2} className="heading">
            Awards
          </Heading>
          <Heading level={3} className="mt-8 text-xl font-bold">
            2nd prize, NameSpace Hackathon
          </Heading>
          <p className="mt-2 text-soft">
            More than 1,000 teams took part across India. Four of us built
            Coincentrate, a focus-tracking app.
          </p>
          <p className="mt-3 text-soft">
            I also hold HackerRank certificates in Java and React.
          </p>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="bg-panel"
      >
        <div className="wrap py-24 lg:py-32">
          <Heading
            level={2}
            id="contact-title"
            className="display max-w-[58rem] text-[clamp(2.4rem,6vw,5.5rem)]"
          >
            Need someone who finds the bug first?
          </Heading>
          <p className="mt-6 max-w-[36rem] lead">
            Email me about testing or test automation roles. I usually reply
            within 24 hours.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button
              size="lg"
              variant="primary"
              label="Email me"
              href={`mailto:${PROFILE.email}`}
            />
            <CopyEmail email={PROFILE.email} />
          </div>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
            <Link hasUnderline href={PROFILE.linkedin}>
              LinkedIn
            </Link>
            <Link hasUnderline href={PROFILE.github}>
              GitHub
            </Link>
            <Link hasUnderline href={PROFILE.coding}>
              Coding profile
            </Link>
            <Link hasUnderline href={PROFILE.cv}>
              CV (PDF)
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
