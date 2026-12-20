import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type SantrimanLogoLoopProps = {
  title?: string;
  subtitle?: string;
  accent?: string;
  bg?: string;
};

/**
 * 100% deterministic seamless Remotion loop (frame 0 === durationInFrames).
 * Zero CSS animations, zero Math.random(), pure frame-based math using <Img>.
 */
export default function SantrimanLogoLoop({
  title = "Santriman Studios",
  subtitle = "Automate. Optimize. Create.",
  accent = "#14D9C5",
  bg = "#0B0D10",
}: SantrimanLogoLoopProps) {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const u = Math.min(width, height);

  // Seamless periodic phase [0 .. 2*PI]
  const phase = (frame / durationInFrames) * Math.PI * 2;

  // Smooth 3D-feel hover float, micro-tilt, and subtle breathing scale
  const floatY = Math.sin(phase) * (u * 0.022);
  const tiltY = Math.sin(phase) * 9;
  const tiltX = Math.cos(phase) * 5;
  const hoverScale = 1 + Math.sin(phase * 2) * 0.018;

  // Ground shadow reacts inversely to logo elevation
  const shadowScale = interpolate(floatY, [-u * 0.022, u * 0.022], [0.84, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shadowOpacity = interpolate(floatY, [-u * 0.022, u * 0.022], [0.28, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Diagonal specular sheen sweeping cleanly across the logo twice per cycle
  const sheenCycle = (frame % Math.max(1, Math.round(durationInFrames / 2))) / Math.max(1, Math.round(durationInFrames / 2));
  const sheenX = interpolate(sheenCycle, [0, 0.45, 1], [-140, 240, 240], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Orbital rings rotating deterministically (exact 360deg per cycle)
  const orbitDeg = interpolate(frame, [0, durationInFrames], [0, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Deterministic ambient micro-particles (using Remotion random(seed))
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        angle: random(`ang-${i}`) * Math.PI * 2,
        radius: 0.34 + random(`rad-${i}`) * 0.14,
        size: 3 + random(`sz-${i}`) * 4,
        speed: random(`spd-${i}`) > 0.5 ? 1 : -1,
        offset: random(`off-${i}`) * Math.PI * 2,
      })),
    []
  );

  const logoSize = Math.round(u * 0.44);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Orbital architectural ring */}
      <svg
        width={u}
        height={u}
        viewBox={`0 0 ${u} ${u}`}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <g transform={`translate(${u / 2}, ${u / 2})`}>
          <circle r={u * 0.36} fill="none" stroke="#FFFFFF" strokeOpacity={0.07} strokeWidth={1.5} />
          <g transform={`rotate(${orbitDeg})`}>
            <circle
              r={u * 0.3}
              fill="none"
              stroke={accent}
              strokeOpacity={0.28}
              strokeWidth={1.5}
              strokeDasharray="10 16"
            />
            <circle cx={u * 0.3} cy={0} r={5} fill="#5EF2B0" />
          </g>
          {particles.map((p, idx) => {
            const a = p.angle + phase * p.speed;
            const px = Math.cos(a) * (u * p.radius);
            const py = Math.sin(a) * (u * p.radius);
            const op = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(phase * 2 + p.offset));
            return <circle key={idx} cx={px} cy={py} r={p.size} fill={accent} fillOpacity={op} />;
          })}
        </g>
      </svg>

      {/* Dynamic reactive shadow below the floating official logo */}
      <div
        style={{
          position: "absolute",
          top: `calc(50% + ${Math.round(logoSize * 0.54)}px)`,
          width: Math.round(logoSize * 0.72),
          height: Math.round(logoSize * 0.12),
          borderRadius: "50%",
          background: "radial-gradient(ellipse at center, rgba(20,217,197,0.45), rgba(0,0,0,0) 70%)",
          transform: `scale(${shadowScale})`,
          opacity: shadowOpacity,
        }}
      />

      {/* Official Santriman Studios Logo in 3D-feel hover loop */}
      <div
        style={{
          width: logoSize,
          height: logoSize,
          borderRadius: Math.round(logoSize * 0.24),
          overflow: "hidden",
          position: "relative",
          perspective: 900,
          transform: `translate3d(0, ${floatY}px, 0) perspective(900px) rotateY(${tiltY}deg) rotateX(${tiltX}deg) scale(${hoverScale})`,
          boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
        }}
      >
        <Img
          src={staticFile("santriman-logo.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        {/* Specular diagonal sheen */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(110deg, rgba(255,255,255,0) 35%, rgba(255,255,255,0.34) 50%, rgba(255,255,255,0) 65%)",
            transform: `translateX(${sheenX}%)`,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Caption */}
      <div
        style={{
          position: "absolute",
          bottom: Math.round(height * 0.08),
          textAlign: "center",
          maxWidth: "86%",
        }}
      >
        <div style={{ color: "#F4F5F7", fontSize: Math.round(u * 0.044), fontWeight: 700, letterSpacing: "-0.02em" }}>
          {title}
        </div>
        <div style={{ color: accent, fontSize: Math.round(u * 0.022), marginTop: 6, fontFamily: "monospace" }}>
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
}
