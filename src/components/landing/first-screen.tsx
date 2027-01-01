import { DemoSection } from "./demo-section";
import { Hero } from "./hero";

/** The headline, and the demo standing on the bottom edge of the screen. */
export function FirstScreen() {
  return (
    <div className="isolate overflow-clip lg:flex lg:min-h-[calc(min(100svh,1240px)-4.5rem)] lg:flex-col">
      <Hero />
      <DemoSection />
    </div>
  );
}
