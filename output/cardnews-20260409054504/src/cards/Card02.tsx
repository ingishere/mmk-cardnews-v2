import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [20, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", opacity: fadeOut }}>
      {/* Image — top 55% */}
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-02.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", opacity: imgOpacity }}
        />
        {/* Subtle bottom fade on image area */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 80,
            background: `linear-gradient(to bottom, transparent, ${POPEYE.colors.background})`,
          }}
        />
      </div>

      {/* Text — bottom 45% */}
      <div
        style={{
          width: "100%",
          height: "45%",
          background: POPEYE.colors.background,
          padding: "48px 72px 90px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Section label */}
        <div
          style={{
            fontSize: 30,
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontWeight: 700,
            letterSpacing: "0.10em",
            textTransform: "uppercase",
            color: "#7A9E7E",
            marginBottom: 16,
            opacity: bodyOpacity,
          }}
        >
          LAYERING TIP
        </div>

        {/* Headline */}
        <h2
          style={{
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontSize: 52,
            fontWeight: 700,
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            color: POPEYE.colors.primary,
            lineHeight: 1.1,
            margin: 0,
            marginBottom: 20,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          레이어링이
          <br />
          답이다
        </h2>

        {/* Body — layering guide */}
        <div style={{ opacity: bodyOpacity }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { step: "이너", desc: "티셔츠 또는 긴팔 셔츠" },
              { step: "미들", desc: "가디건 또는 오버셔츠" },
              { step: "아우터", desc: "라이트 재킷·데님 재킷" },
            ].map(({ step, desc }) => (
              <div
                key={step}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: POPEYE.typography.headline.fontFamily,
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#7A9E7E",
                    letterSpacing: "0.05em",
                    minWidth: 70,
                  }}
                >
                  {step}
                </span>
                <span
                  style={{
                    fontFamily: POPEYE.typography.body.fontFamily,
                    fontSize: 34,
                    fontWeight: 400,
                    color: POPEYE.colors.primary,
                    lineHeight: 1.4,
                  }}
                >
                  {desc}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Page number */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 28,
            fontWeight: 300,
            letterSpacing: 3,
            color: "rgba(26,26,26,0.3)",
            fontFamily: POPEYE.typography.body.fontFamily,
          }}
        >
          2 / 3
        </div>
      </div>
    </AbsoluteFill>
  );
};
