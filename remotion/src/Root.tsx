import React from "react";
import { Composition } from "remotion";
import SantrimanLogoLoop from "./scenes/SantrimanLogoLoop";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SantrimanLogoLoop"
        component={SantrimanLogoLoop}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{
          title: "Santriman Studios",
          subtitle: "Automate. Optimize. Create.",
          accent: "#14D9C5",
          bg: "#0B0D10",
        }}
      />
      <Composition
        id="SantrimanHeroBanner"
        component={SantrimanLogoLoop}
        durationInFrames={180}
        fps={30}
        width={1600}
        height={900}
        defaultProps={{
          title: "Santriman Studios",
          subtitle: "Automate. Optimize. Create.",
          accent: "#14D9C5",
          bg: "#0B0D10",
        }}
      />
    </>
  );
};
