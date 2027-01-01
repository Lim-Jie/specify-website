import { DemoPlayer } from "./demo-player";
import { DemoWindow } from "./demo-window";
import { MotionStyles } from "./motion/motion";

export function Demo() {
  return (
    <>
      <MotionStyles />
      <DemoPlayer>
        <DemoWindow />
      </DemoPlayer>
    </>
  );
}
