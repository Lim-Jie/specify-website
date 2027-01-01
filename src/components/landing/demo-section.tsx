import { Demo } from "@/components/demo/demo";

export function DemoSection() {
  return (
    <section
      id="demo"
      aria-label="Preview"
      className="page-width mt-auto pt-hero-below"
    >
      <Demo />
    </section>
  );
}
