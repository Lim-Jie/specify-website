import { Closing } from "@/components/landing/closing";
import { Developers } from "@/components/landing/developers";
import { FirstScreen } from "@/components/landing/first-screen";
import { NavigationBar } from "@/components/landing/navigation-bar";
import { WhySpecify } from "@/components/landing/why-specify";
import { Workflow } from "@/components/landing/workflow";

// One hour, like the star count in the navigation bar.
export const revalidate = 3600;

export default function LandingPage() {
  return (
    <>
      <NavigationBar />
      <main id="top">
        <FirstScreen />
        <WhySpecify />
        <Workflow />
        <Developers />
      </main>
      <Closing />
    </>
  );
}
