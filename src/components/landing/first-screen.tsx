import { DemoSection } from "./demo-section";
import { Hero } from "./hero";
import { NavigationBar } from "./navigation-bar";

/** The headline, and the demo standing on the bottom edge of the screen. */
export function FirstScreen() {
  return (
    <div className="stays-behind isolate fades-behind overflow-clip lg:flex lg:min-h-[min(100svh,1240px)] lg:flex-col">
      <NavigationBar />
      <Hero />
      <DemoSection />
    </div>
  );
}
