import type { ComponentProps } from "react";

const variants = {
  primary:
    "min-h-[46px] border-brand bg-brand px-5 text-label text-on-brand hover:border-brand-hover hover:bg-brand-hover",
  outline:
    "min-h-11 border-line bg-canvas px-3 text-base hover:border-drawing md:px-4",
  onBrand:
    "min-h-[46px] border-on-brand bg-on-brand px-5 text-label text-brand-ink",
  onBrandOutline: "min-h-[46px] border-on-brand px-5 text-label text-on-brand",
};

type ButtonLinkProps = ComponentProps<"a"> & { variant: keyof typeof variants };

export function ButtonLink({ variant, ...props }: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex items-center justify-center rounded-[7px] border font-semibold whitespace-nowrap transition-[background-color,border-color] duration-150 ${variants[variant]}`}
      {...props}
    />
  );
}
