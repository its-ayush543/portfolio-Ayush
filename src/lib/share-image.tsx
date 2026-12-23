import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };

/** The site's heading font. Falls back to the built-in one if Google Fonts can't be reached. */
async function headingFont() {
  try {
    const css = await (
      await fetch(
        "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@112,750",
        { signal: AbortSignal.timeout(5000) }
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
    if (!url) return undefined;
    const data = await (
      await fetch(url, { signal: AbortSignal.timeout(5000) })
    ).arrayBuffer();
    return [{ name: "Archivo", data, weight: 700 as const }];
  } catch {
    return undefined;
  }
}

export async function shareImage(
  intro: string,
  title: string[],
  result: string
) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#111416",
        color: "#f0f3f3",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "64px 72px 0",
        }}
      >
        <div style={{ fontSize: 38, display: "flex", color: "#a7b0b5" }}>
          {intro}
        </div>
        <div
          style={{
            fontSize: 88,
            lineHeight: 1.05,
            letterSpacing: -2,
            marginTop: 40,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "#14352a",
          padding: "36px 72px",
          fontSize: 38,
        }}
      >
        <svg width="46" height="46" viewBox="0 0 32 32">
          <path
            d="M4 17l8 8L28 8"
            fill="none"
            stroke="#4fdc9b"
            strokeWidth="5"
          />
        </svg>
        <span style={{ marginLeft: 24 }}>{result}</span>
      </div>
    </div>,
    { ...size, fonts: await headingFont() }
  );
}
