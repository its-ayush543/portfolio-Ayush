import type { StaticImageData } from "next/image";
import { DATA } from "@/app/data";
import interviewEdge from "@/assets/interviewEdge.jpg";
import julley from "@/assets/julley.webp";
import languify from "@/assets/languify.png";
import unshuffle from "@/assets/unshuffle-playlists.webp";

export const PROFILE = {
  name: DATA.HEADER.NAME,
  email: DATA.HEADER.EMAIL.replace("mailto:", ""),
  cv: DATA.HEADER.RESUME,
  github: DATA.HEADER.GITHUB,
  linkedin: DATA.HEADER.LINKEDIN,
  coding: DATA.HEADER.CODING_PROFILE,
};

export interface Project {
  slug: string;
  name: string;
  /** One sentence: what it is. Also used as the page description. */
  summary: string;
  live?: { label: string; href: string };
  /** Link text for the project page. */
  read: string;
  /** Short fact for the share image. */
  highlight: string;
  /** Left out when the code is private. */
  github?: string;
  stack: string[];
  image?: { src: StaticImageData; alt: string };
  evidence?: "tests" | "chart";
  story: { heading: string; body: string[] }[];
}

export const PROJECTS: Project[] = [
  {
    slug: "payments-qa-framework",
    name: "Payments QA framework",
    summary:
      "An automated test suite for a small payments service, covering its API, its database and its web form.",
    read: "How I built the test suite",
    highlight: "28 tests on every code change",
    github: "https://github.com/its-ayush543/payments-qa-framework",
    stack: [
      "Python",
      "pytest",
      "Playwright",
      "FastAPI",
      "SQL",
      "GitHub Actions",
    ],
    evidence: "tests",
    story: [
      {
        heading: "The problem",
        body: [
          "At work I test banking integrations by hand: I write test cases, check APIs in Postman and validate the data behind them in SQL. This project turns those same checks into automated tests.",
          "It needed something realistic to test, so I built a small payments service with accounts, balances and a ledger. It handles EFT, RTGS and bill payments.",
        ],
      },
      {
        heading: "Decisions",
        body: [
          "An API can return the right status code and still store the wrong data. So the database tests query the tables directly: was the right amount debited, was exactly one ledger row written, and is the total money unchanged?",
          "Every test starts with a fresh database, so tests can’t affect each other. The browser tests use a page object, which keeps form details in one place.",
          "Sending the same payment twice has its own test. The second request must return 409, and the balance must not move again.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "The service is a demo with made-up accounts, and it uses SQLite. The tests cover correctness, not load or security.",
        ],
      },
    ],
  },
  {
    slug: "unshuffle",
    name: "Unshuffle",
    summary:
      "A Spotify app that sorts your Liked Songs into playlists by mood, ready to review, edit and save.",
    live: {
      label: "Try the demo, no login",
      href: "https://unshuffle-devx.vercel.app/demo",
    },
    read: "How I built Unshuffle",
    highlight: "Sorts your liked songs by mood",
    github: "https://github.com/its-ayush543/unshuffle",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Spotify Web API",
      "Groq",
      "Last.fm API",
    ],
    image: {
      src: unshuffle,
      alt: "Unshuffle suggesting 20 playlists, including “delulu is the solulu” with 85 songs and “do not disturb, just vibing” with 76",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "Liked Songs is one long list with every mood mixed together. Unshuffle labels each song with up to 3 of 23 vibes, plus energy, mood and language, then groups them into playlists such as “3am overthinking club”.",
        ],
      },
      {
        heading: "Decisions",
        body: [
          "The AI runs on a free tier, so rate limits shaped the design. Two Groq models work in parallel, and each batch is sized from the limits the API reports in its response headers, so requests rarely hit a 429.",
          "Each song is labelled only once. Labels go into a shared cache, so returning users mostly skip the AI step. Every label is checked against the vibe list before it is stored.",
          "Spotify only lets approved accounts sign in while an app is in development mode. So I built a demo that replays a saved library of 300 songs.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "A first run of 686 songs takes about 3 minutes. All users share one free AI key, so a very large library can take longer.",
        ],
      },
    ],
  },
  {
    slug: "model-extraction-attack",
    name: "Model extraction attack",
    summary:
      "An experiment in copying a face-recognition model using only the answers it gives.",
    read: "How the attack works",
    highlight: "Over 99% agreement after 3,000 questions",
    github: "https://github.com/its-ayush543/ME-Extraction-ModeL",
    stack: [
      "Python",
      "PyTorch",
      "FaceNet",
      "scikit-learn",
      "Pandas",
      "Matplotlib",
    ],
    evidence: "chart",
    story: [
      {
        heading: "The problem",
        body: [
          "During my DRDO internship I simulated an attacker who can send queries to a face-recognition model but can’t see inside it. How many answers do they need before they can train a working copy?",
          "The target model recognises 62 people from the public Labeled Faces in the Wild dataset.",
        ],
      },
      {
        heading: "Decisions",
        body: [
          "I trained 18 copies: three query budgets, three levels of label noise and two model sizes. That shows what each one does to the attack.",
          "I measured fidelity, which is how often the copy gives the same answer as the original. Accuracy alone would hide the result: with 3,000 queries and 20% wrong labels, accuracy drops to about 79–80%, while fidelity stays above 99%.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "This was one dataset and one target model, and the attacker queried it with face embeddings rather than raw photos. The numbers describe this setup, not face recognition in general.",
        ],
      },
    ],
  },
  {
    slug: "interview-edge",
    name: "InterviewEdge",
    summary:
      "A mock interview app that asks questions out loud, then scores your answers.",
    live: {
      label: "Open InterviewEdge",
      href: "https://interview-edge-v2.vercel.app/",
    },
    read: "How I built InterviewEdge",
    highlight: "Mock interviews, asked out loud",
    github: "https://github.com/its-ayush543/InterviewEdge-v2",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Gemini API",
      "VAPI",
    ],
    image: {
      src: interviewEdge,
      alt: "InterviewEdge home page with the heading “Get Interview Ready with AI-Powered Practice and Feedback”",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "Reading interview questions isn’t the same as answering them aloud. InterviewEdge runs the interview as a voice call, then gives written feedback.",
        ],
      },
      {
        heading: "Decisions",
        body: [
          "Gemini writes questions for the role, level and tech stack you choose. The prompt rules out special characters, because a voice assistant has to read the questions aloud.",
          "After the call, the transcript is scored in five fixed areas, including communication, technical knowledge and problem solving. The response must match a set schema, so every report has the same structure.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "The scores come from an AI model, so they are practice feedback rather than a real assessment. You need an account to start an interview.",
        ],
      },
    ],
  },
  {
    slug: "julley",
    name: "Julley",
    summary:
      "A browser game that rides the real road from Kaza to Batal in Spiti. I did it for fun, to try vibe coding, and AI wrote the code.",
    live: {
      label: "Ride it (needs a PC)",
      href: "https://julley-ride.vercel.app/",
    },
    read: "How the side quest went",
    highlight: "A side quest in vibe coding",
    stack: ["Claude Code", "TypeScript", "Three.js", "Vite"],
    image: {
      src: julley,
      alt: "Riding across Chicham Bridge in Julley, between rows of prayer flags, at 35 km/h and 4,025 metres above sea level",
    },
    story: [
      {
        heading: "The side quest",
        body: [
          "This one was just for fun. I wanted to try vibe coding, and a motorcycle ride through Spiti seemed like a good way to find out how far it could go.",
          "AI wrote the code. I decided what the game should be, rode it at every stage and said what felt wrong.",
        ],
      },
      {
        heading: "What I sent back",
        body: [
          "The first version steered itself too much, so automatic steering is now off unless you turn it on.",
          "Later the bike leaned into bends like a MotoGP racer. I asked for everyday road riding, so now it stays nearly upright and the handlebars turn instead.",
          "The ride also used to stop between stretches of road. Now short clips, filmed inside the game, join them together.",
        ],
      },
      {
        heading: "How real it is",
        body: [
          "The road comes from OpenStreetMap and the mountains from satellite height data. There are eight stretches, past Key Monastery and Chicham Bridge and over Kunzum La.",
          "Not everything is measured. The bends are a little wider so you can ride them, the gorge under Chicham Bridge was shaped by hand, and distances between stretches are shortened.",
        ],
      },
      {
        heading: "Limits",
        body: [
          "It needs a PC with a keyboard, so it won’t run on a phone. And it’s a game, so please don’t plan a real trip with it.",
        ],
      },
    ],
  },
  {
    slug: "languify",
    name: "Languify",
    summary:
      "A language-learning app with lessons, hearts, quests and a leaderboard. I built it by following a tutorial.",
    live: { label: "Open Languify", href: "https://languify-devx.vercel.app/" },
    read: "What I learned from Languify",
    highlight: "Lessons, quests and a leaderboard",
    github: "https://github.com/its-ayush543/Languify",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Stripe",
      "PostgreSQL",
      "Drizzle ORM",
      "Clerk",
    ],
    image: {
      src: languify,
      alt: "Languify home page with cartoon characters and a choice of five languages",
    },
    story: [
      {
        heading: "What I learned",
        body: [
          "I followed a tutorial to learn payments, sign-in and a larger data model in Next.js. Courses, units, lessons and challenges live in PostgreSQL, and a Stripe webhook keeps subscriptions up to date.",
        ],
      },
    ],
  },
];

export const getProject = (slug: string) =>
  PROJECTS.find((project) => project.slug === slug);

export const EXPERIENCE = [
  {
    company: "FNZ India",
    meta: "Gurugram, January 2026 to now",
    intro:
      "I joined as an intern on payments, became a Junior Analyst in July 2026, and now work on onboarding.",
    roles: [
      {
        title: "Junior Analyst",
        dates: "July 2026 to now",
        points: [
          "Test a bank onboarding integration and a GIC issuer integration through system integration and regression testing.",
          "Check APIs with Postman and Insomnia, and the data behind them in SQL Server.",
          "Join weekly client calls on defect triage and requirement reviews.",
          "Received a QA Quality Ninja appreciation for a smooth move from payments to onboarding.",
          "Building an overlay tool that captures evidence while tests are run.",
        ],
      },
      {
        title: "Intern Analyst",
        dates: "January to July 2026",
        points: [
          "Tested EFT, RTCT and bill payments for a bank client, from requirements to end-to-end scenarios.",
          "Wrote test cases in JIRA and Xray, and checked results with Postman and SQL Server.",
        ],
      },
    ],
  },
  {
    company: "DRDO",
    meta: "New Delhi, June to July 2025",
    intro: "India’s Defence Research and Development Organisation.",
    roles: [
      {
        title: "Summer Intern",
        dates: "June to July 2025",
        points: [
          "Simulated a model extraction attack on a face-recognition model and trained 18 copies in PyTorch.",
          "Automated the experiments so that every run can be repeated.",
        ],
      },
    ],
  },
];

export const SKILLS: {
  group: string;
  items: string;
  used: { label: string; href: string }[];
}[] = [
  {
    group: "Testing",
    items:
      "System integration, regression, API and manual testing, test case design, defect tracking, Postman, Insomnia, JIRA, Xray",
    used: [{ label: "FNZ", href: "/#experience" }],
  },
  {
    group: "Test automation",
    items:
      "Python, pytest, Playwright, GitHub Actions. Learning Java with Playwright",
    used: [
      {
        label: "Payments QA framework",
        href: "/projects/payments-qa-framework",
      },
    ],
  },
  {
    group: "Data",
    items: "SQL, SQL Server, PostgreSQL, Firebase",
    used: [
      { label: "FNZ", href: "/#experience" },
      { label: "Languify", href: "/projects/languify" },
      { label: "InterviewEdge", href: "/projects/interview-edge" },
    ],
  },
  {
    group: "Web",
    items: "TypeScript, JavaScript, React, Next.js, Tailwind CSS",
    used: [
      { label: "Unshuffle", href: "/projects/unshuffle" },
      { label: "InterviewEdge", href: "/projects/interview-edge" },
    ],
  },
  {
    group: "Machine learning",
    items: "PyTorch, scikit-learn, Pandas, NumPy, Matplotlib",
    used: [
      {
        label: "Model extraction attack",
        href: "/projects/model-extraction-attack",
      },
    ],
  },
];

/** Skills from the CV that no project above demonstrates. */
export const ALSO = "I also know Java, C++, HTML, CSS and React Native.";
