import { ImageResponse } from "next/og";
import { getContent } from "@/lib/content";

/**
 * Default 1200x630 social preview image (WhatsApp, Facebook, X), generated
 * from content at build time. Used by buildMetadata() when a page has no
 * image of its own.
 * TODO(brand): consider replacing with a designed image that includes the
 * candidate photo and logo.
 */
export function GET() {
  const { site } = getContent();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#085a2c",
          color: "white",
          borderBottom: "24px solid #1d5bd8",
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: 4, color: "#d2efdc" }}>
          {`${site.partyShort} · ${site.partyName.toUpperCase()}`}
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, marginTop: 24, lineHeight: 1.1 }}>{site.candidateName}</div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#ecf8f0" }}>{site.slogan}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
