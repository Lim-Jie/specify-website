import type { ComponentProps } from "react";

const variants = {
  primary:
    "min-h-[46px] border-action bg-action px-5 text-white hover:border-action-hover hover:bg-action-hover",
  outline: "min-h-11 border-line bg-canvas px-3 hover:border-drawing md:px-4",
  blueprint: "min-h-[46px] border-white bg-white px-5 text-blueprint-button",
  blueprintOutline: "min-h-[46px] border-white/60 px-5 text-white",
};

type ButtonLinkProps = ComponentProps<"a"> & { variant: keyof typeof variants };

export function ButtonLink({ variant, ...props }: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex items-center justify-center rounded-[7px] border text-base font-semibold whitespace-nowrap transition-[background-color,border-color] duration-150 ${variants[variant]}`}
      {...props}
    />
  );
}
