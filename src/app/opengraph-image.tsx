import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

/**
 * Link-preview image (WhatsApp, Facebook, LinkedIn, X…).
 * Next.js renders this to a 1200×630 PNG at build time and adds the meta tags.
 * A copy is also saved at /public/og-image.png for manual uploads.
 */
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#0F172A";
const EMERALD = "#059669";
const MUTED = "#64748B";

const FONT_DIR = join(process.cwd(), "node_modules/@fontsource");

export default async function OpengraphImage() {
  const [serif, serifItalic, sans, sansBold] = await Promise.all([
    readFile(join(FONT_DIR, "instrument-serif/files/instrument-serif-latin-400-normal.woff")),
    readFile(join(FONT_DIR, "instrument-serif/files/instrument-serif-latin-400-italic.woff")),
    readFile(join(FONT_DIR, "plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff")),
    readFile(join(FONT_DIR, "plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff")),
  ]);

  const badges = ["Authorized DHA & Bahria Dealer", "100% Verified Files", "12+ Years"];
  const listings = [
    { t: "1 Kanal Villa · DHA Phase 6", p: "PKR 12.5 Crore", s: "Possession Ready" },
    { t: "10 Marla Plot · DHA Phase 7", p: "PKR 4.25 Crore", s: "Hot Deal" },
    { t: "1 Kanal Portion · DHA Islamabad", p: "PKR 1.80 Lac/Month", s: "For Rent" },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#FFFFFF",
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          fontFamily: "Jakarta",
          color: NAVY,
        }}
      >
        {/* Emerald glow */}
        <div
          style={{
            position: "absolute",
            top: -220,
            left: -160,
            width: 620,
            height: 620,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(5,150,105,0.18) 0%, rgba(5,150,105,0) 70%)",
            display: "flex",
          }}
        />

        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 0 52px 72px", width: 680 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                backgroundColor: NAVY,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                <path d="M4 20V9l8-5 8 5v11" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M9 20v-6h6v6" stroke="#34D399" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>Prime Estate</div>
              <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 3, color: MUTED }}>
                & CONSULTANTS
              </div>
            </div>
          </div>

          {/* Pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginTop: 40,
              alignSelf: "flex-start",
              padding: "8px 18px 8px 12px",
              borderRadius: 999,
              backgroundColor: "#ECFDF5",
              border: "1px solid rgba(5,150,105,0.25)",
              color: "#047857",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: EMERALD, display: "flex" }} />
            {site.verifiedListings} Verified Listings Ready for Transfer
          </div>

          {/* Headline */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              marginTop: 22,
              fontSize: 62,
              lineHeight: 1.04,
              fontWeight: 700,
              letterSpacing: -2,
            }}
          >
            <span>Verified homes, plots & files you can&nbsp;</span>
            <span style={{ fontFamily: "Instrument", fontStyle: "italic", fontWeight: 400, color: EMERALD }}>
              trust.
            </span>
          </div>

          <div style={{ marginTop: 16, fontSize: 20, lineHeight: 1.45, color: MUTED, display: "flex" }}>
            DHA Lahore · Bahria Town · DHA Islamabad · DHA Bahawalpur
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
            {badges.map((b) => (
              <div
                key={b}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "9px 14px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  backgroundColor: "#FFFFFF",
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12.5l4.5 4.5L19 7.5" stroke={EMERALD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {b}
              </div>
            ))}
          </div>
        </div>

        {/* Right: listings stack */}
        <div
          style={{
            position: "absolute",
            right: 56,
            top: 56,
            bottom: 56,
            width: 400,
            borderRadius: 32,
            backgroundColor: NAVY,
            display: "flex",
            flexDirection: "column",
            padding: 24,
            gap: 12,
            color: "#FFFFFF",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: "Instrument", fontSize: 34 }}>Featured</div>
            <div
              style={{
                display: "flex",
                fontSize: 14,
                fontWeight: 700,
                color: "#6EE7B7",
                letterSpacing: 2,
              }}
            >
              LIVE
            </div>
          </div>
          {listings.map((l) => (
            <div
              key={l.t}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "13px 18px",
                borderRadius: 18,
                backgroundColor: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div style={{ display: "flex", fontSize: 13, fontWeight: 700, color: "#6EE7B7", letterSpacing: 1 }}>
                {l.s.toUpperCase()}
              </div>
              <div style={{ display: "flex", fontSize: 24, fontWeight: 700, marginTop: 2 }}>{l.p}</div>
              <div style={{ display: "flex", fontSize: 16, color: "#94A3B8", marginTop: 2 }}>{l.t}</div>
            </div>
          ))}
          <div
            style={{
              marginTop: "auto",
              display: "flex",
              justifyContent: "center",
              padding: "13px 0",
              borderRadius: 14,
              backgroundColor: "#25D366",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            Schedule a visit on WhatsApp
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument", data: serif, style: "normal", weight: 400 },
        { name: "Instrument", data: serifItalic, style: "italic", weight: 400 },
        { name: "Jakarta", data: sans, style: "normal", weight: 500 },
        { name: "Jakarta", data: sansBold, style: "normal", weight: 700 },
      ],
    },
  );
}
