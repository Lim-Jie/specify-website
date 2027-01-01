import { Demo } from "@/components/demo/demo";

export function DemoSection() {
  return (
    <section
      id="demo"
      aria-label="Preview"
      className="page-width pt-[clamp(16px,2.5vw,36px)] pb-5"
    >
      <Demo />
    </section>
  );
}
