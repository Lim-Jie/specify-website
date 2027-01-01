import { Closing } from "@/components/landing/closing";
import { Developers } from "@/components/landing/developers";
import { FirstScreen } from "@/components/landing/first-screen";
import { Questions } from "@/components/landing/questions";
import { WhySpecify } from "@/components/landing/why-specify";
import { Workflow } from "@/components/landing/workflow";

// One hour, like the star count in the navigation bar.
export const revalidate = 3600;

export default function LandingPage() {
  return (
    <>
      <main>
        <FirstScreen />
        <WhySpecify />
        {/* Slides over the section above, so it needs a background of its own. */}
        <div className="relative bg-canvas">
          <Workflow />
          <Developers />
          <Questions />
        </div>
      </main>
      <Closing />
    </>
  );
}
