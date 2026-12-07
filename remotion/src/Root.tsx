import React from "react";
import { Composition } from "remotion";
import { EastlandShort, EASTLAND_FRAMES } from "./videos/eastland/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="EastlandShort" component={EastlandShort} durationInFrames={EASTLAND_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
