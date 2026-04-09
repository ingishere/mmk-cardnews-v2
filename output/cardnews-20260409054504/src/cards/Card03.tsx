import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card03: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [TITLE_IN - 5, TITLE_IN + 8], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [24, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  const colors = [
    { name: "아이보리", hex: "#F5F0E4", label: "베이스" },
    { name: "올리브", hex: "#7A9E7E", label: "미들" },
    { name: "베이지", hex: "#D4B483", label: "액센트" },
  ];

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-03.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* Gradient overlay — POPEYE closing style */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: POPEYE.overlay.closing,
        }}
      />

      {/* Text zone — lower area */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 72,
          right: 72,
        }}
      >
        {/* Tag */}
        <div
          style={{
            fontSize: 30,
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#7A9E7E",
            marginBottom: 18,
            opacity: tagOpacity,
          }}
        >
          COLOR PALETTE
        </div>

        {/* Headline */}
        <h2
          style={{
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            color: "#FAFAFA",
            lineHeight: 1.05,
            margin: 0,
            marginBottom: 24,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          봄 컬러 픽
        </h2>

        {/* Color swatches */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 16,
            marginBottom: 20,
            opacity: bodyOpacity,
          }}
        >
          {colors.map(({ name, hex, label }) => (
            <div
              key={name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 8,
                  background: hex,
                  border: "2px solid rgba(255,255,255,0.3)",
                }}
              />
              <span
                style={{
                  fontFamily: POPEYE.typography.body.fontFamily,
                  fontSize: 28,
                  fontWeight: 400,
                  color: "rgba(247,244,238,0.9)",
                  lineHeight: 1.2,
                }}
              >
                {name}
              </span>
              <span
                style={{
                  fontFamily: POPEYE.typography.body.fontFamily,
                  fontSize: 26,
                  fontWeight: 300,
                  color: "rgba(247,244,238,0.55)",
                  letterSpacing: "0.04em",
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Body text */}
        <p
          style={{
            fontFamily: POPEYE.typography.body.fontFamily,
            fontSize: 34,
            fontWeight: 400,
            color: "rgba(247,244,238,0.85)",
            lineHeight: 1.55,
            margin: 0,
            opacity: bodyOpacity,
          }}
        >
          아이보리 + 올리브 + 베이지
          <br />
          이 세 가지면 봄 코디 완성
        </p>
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
          color: "rgba(255,255,255,0.4)",
          fontFamily: POPEYE.typography.body.fontFamily,
        }}
      >
        3 / 3
      </div>
    </AbsoluteFill>
  );
};
