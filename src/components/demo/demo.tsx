import { DemoPlayer } from "./demo-player";
import { DemoWindow } from "./demo-window";
import { MotionStyles } from "./motion/motion";
import { SpeakerCaption } from "./speaker-caption";

export function Demo() {
  return (
    <>
      <MotionStyles />
      <DemoPlayer>
        <DemoWindow />
        <SpeakerCaption />
      </DemoPlayer>
    </>
  );
}
