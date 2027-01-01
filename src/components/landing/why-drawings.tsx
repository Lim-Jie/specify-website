import type { ReactNode } from "react";

const outline = "fill-none stroke-drawing stroke-[1.25]";
const placeholder = "fill-line";
const accentLine = "fill-none stroke-brand stroke-2";
const accentBlock = "fill-brand";
const label = "fill-ink text-base";
const code = "fill-ink font-mono text-small";

function Drawing({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 200"
      aria-hidden="true"
      className="m-auto block w-full max-w-[440px] overflow-visible px-2 pt-6 pb-2 sm:px-5 sm:pt-7.5 sm:pb-2.5 fits:min-h-0 fits:max-w-[500px] fits:flex-1 fits:pt-[clamp(16px,3svh,30px)]"
    >
      {children}
    </svg>
  );
}

export function ProposalDrawing() {
  return (
    <Drawing>
      <rect className={outline} x="10" y="10" width="380" height="180" rx="8" />
      <path className={outline} d="M10 42H390" />
      <rect
        className={placeholder}
        x="34"
        y="64"
        width="150"
        height="12"
        rx="3"
      />
      <rect
        className={placeholder}
        x="34"
        y="86"
        width="104"
        height="12"
        rx="3"
      />
      <rect
        className={outline}
        strokeDasharray="5 5"
        x="262"
        y="64"
        width="104"
        height="38"
        rx="6"
      />
      <path
        className={accentLine}
        d="M314 110C308 146 244 158 188 151M198 143l-11 8 10 10"
      />
      <rect
        className={accentBlock}
        x="34"
        y="128"
        width="144"
        height="42"
        rx="6"
      />
      <text
        className="fill-on-brand text-label font-semibold"
        x="106"
        y="155"
        textAnchor="middle"
      >
        Book now
      </text>
    </Drawing>
  );
}

export function RealSoftwareDrawing() {
  const cards = [34, 154, 274];
  return (
    <Drawing>
      <rect className={outline} x="10" y="10" width="380" height="180" rx="8" />
      <path className={outline} d="M10 48H390" />
      <circle className={outline} cx="30" cy="29" r="5" />
      <circle className={outline} cx="47" cy="29" r="5" />
      <text className={code} x="68" y="35">
        staging.yourapp.com
      </text>
      {cards.map((x) => (
        <rect
          key={x}
          className={placeholder}
          x={x}
          y="72"
          width="92"
          height="94"
          rx="5"
        />
      ))}
      <path
        className={accentLine}
        d="M144 78V62h16M240 62h16v16M256 160v16h-16M160 176h-16v-16"
      />
    </Drawing>
  );
}

export function ContributorsDrawing() {
  const people = [
    { role: "Client", top: 22 },
    { role: "Designer", top: 88 },
    { role: "Manager", top: 154 },
  ];
  return (
    <Drawing>
      <path
        className={accentLine}
        d="M158 34C210 34 196 100 244 100M158 100H244M158 166C210 166 196 100 244 100"
      />
      {people.map(({ role, top }) => (
        <g key={role} transform={`translate(0 ${top})`}>
          <circle className={outline} cx="26" cy="7" r="7" />
          <path className={outline} d="M12 28c0-16 28-16 28 0" />
          <text className={label} x="52" y="18">
            {role}
          </text>
        </g>
      ))}
      <rect
        className={outline}
        x="250"
        y="34"
        width="140"
        height="132"
        rx="8"
      />
      <path className={outline} d="M250 60H390" />
      <rect
        className={placeholder}
        x="268"
        y="78"
        width="104"
        height="10"
        rx="3"
      />
      <rect
        className={placeholder}
        x="268"
        y="97"
        width="70"
        height="10"
        rx="3"
      />
      <rect
        className={accentBlock}
        x="268"
        y="122"
        width="62"
        height="24"
        rx="5"
      />
    </Drawing>
  );
}

export function ClearSpecificationDrawing() {
  const parts = [
    { name: "Before", baseline: 92 },
    { name: "After", baseline: 124 },
    { name: "Values", baseline: 156 },
  ];
  return (
    <Drawing>
      <rect className={outline} x="10" y="16" width="156" height="168" rx="8" />
      <text className={`font-semibold ${label}`} x="28" y="48">
        Specification
      </text>
      <path className={outline} d="M10 64H166" />
      {parts.map(({ name, baseline }) => (
        <g key={name} transform={`translate(0 ${baseline})`}>
          <path className={accentLine} d="M28 -6l5 5 9-10" />
          <text className={label} x="54">
            {name}
          </text>
        </g>
      ))}
      <path className={accentLine} d="M174 100h32M197 91l10 9-10 9" />
      <rect
        className={outline}
        x="216"
        y="46"
        width="174"
        height="108"
        rx="8"
      />
      <path className={outline} d="M216 72H390" />
      <text className={code} x="232" y="98">
        get_feedback
      </text>
      <rect
        className={placeholder}
        x="232"
        y="112"
        width="118"
        height="9"
        rx="3"
      />
      <rect
        className={placeholder}
        x="232"
        y="129"
        width="84"
        height="9"
        rx="3"
      />
    </Drawing>
  );
}
