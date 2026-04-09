import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card01: React.FC<CardProps> = ({ durationInFrames }) => {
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

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-01.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* Gradient overlay — POPEYE cover style */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: POPEYE.overlay.cover,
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
        {/* Magazine tag */}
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
          SPRING 2026
        </div>

        {/* Main headline */}
        <h2
          style={{
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontSize: 80,
            fontWeight: 700,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            color: "#FAFAFA",
            lineHeight: 1.05,
            margin: 0,
            marginBottom: 20,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          SPRING
          <br />
          LOOK
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: POPEYE.typography.body.fontFamily,
            fontSize: 36,
            fontWeight: 400,
            color: "rgba(247,244,238,0.88)",
            lineHeight: 1.55,
            margin: 0,
            opacity: bodyOpacity,
          }}
        >
          봄 남자 코디, 지금 당장{"\n"}써먹는 3가지 룩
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
        1 / 3
      </div>
    </AbsoluteFill>
  );
};
