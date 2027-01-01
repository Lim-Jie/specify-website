import { Demo } from "@/components/demo/demo";

export function DemoSection() {
  return (
    <section
      id="demo"
      aria-label="Preview"
      className="page-width pt-hero-below pb-7"
    >
      <Demo />
    </section>
  );
}
