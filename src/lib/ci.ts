export interface CiRun {
  passed: boolean;
  date: string;
  url: string;
}

const RUNS =
  "https://api.github.com/repos/its-ayush543/payments-qa-framework/actions/workflows/ci.yml/runs?branch=main&status=completed&per_page=1";

/** Latest finished run of the payments test suite. Null when GitHub can't be reached. */
export async function latestRun(): Promise<CiRun | null> {
  try {
    const res = await fetch(RUNS, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const run = (await res.json()).workflow_runs?.[0];
    if (!run) return null;
    return {
      passed: run.conclusion === "success",
      date: new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      }).format(new Date(run.updated_at)),
      url: run.html_url,
    };
  } catch {
    return null;
  }
}
