import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

function Icon({ size = 24, ...props }: IconProps & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Icon size={20} strokeWidth="1.75" {...props}>
      <path d="M8 2v3M16 2v3M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </Icon>
  );
}

export function PeopleIcon(props: IconProps) {
  return (
    <Icon size={20} strokeWidth="1.75" {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87" />
      <circle cx="9" cy="7" r="4" />
    </Icon>
  );
}

export function MemberCardIcon(props: IconProps) {
  return (
    <Icon size={20} strokeWidth="1.75" {...props}>
      <path d="M13 19a4 4 0 00-8 0M16 10h2M16 14h2" />
      <circle cx="9" cy="12" r="3" />
      <rect x="2" y="5" width="20" height="14" rx="2" />
    </Icon>
  );
}

export function ReceiptIcon(props: IconProps) {
  return (
    <Icon size={20} strokeWidth="1.75" {...props}>
      <path d="M13 16H8M14 8H8M16 12H8M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
    </Icon>
  );
}

export function TicketIcon(props: IconProps) {
  return (
    <Icon size={20} strokeWidth="1.75" {...props}>
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2ZM13 5v2M13 17v2M13 11v2" />
    </Icon>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <Icon size={14} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </Icon>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <Icon size={11} {...props}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </Icon>
  );
}

export function CloseIcon({ size, ...props }: IconProps & { size: number }) {
  return (
    <Icon size={size} {...props}>
      <path d="M18 6L6 18M6 6l12 12" />
    </Icon>
  );
}

export function NotesIcon(props: IconProps) {
  return (
    <Icon size={22} {...props}>
      <path d="M4 6.5h16M4 12h16" />
      <path stroke="#2b7bb5" strokeWidth="2.2" d="M5.1 17.5h5.8" />
    </Icon>
  );
}

export function SignalIcon(props: IconProps) {
  return (
    <Icon size={20} strokeWidth="3.6" {...props}>
      <path d="M3 19v-3.2M9 19v-6.6M15 19V9M21 19V5.5" />
    </Icon>
  );
}

export function MicrophoneIcon(props: IconProps) {
  return (
    <Icon size={18} {...props}>
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3" />
    </Icon>
  );
}

export function HangUpIcon(props: IconProps) {
  return (
    <Icon size={18} {...props}>
      <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91M22 2L2 22" />
    </Icon>
  );
}

export function FlagIcon(props: IconProps) {
  return (
    <svg width="24" height="28" overflow="visible" {...props}>
      <g
        fill="#dc2626"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        <path d="M4.5 3c3.2-1.7 6-1 8.7.2s5.6 1.6 8.8.1v11.4c-3.2 1.5-6 1.1-8.8-.1s-5.5-1.9-8.7-.2z" />
        <path d="M3 2.5a1 1 0 0 1 2 0V26a1 1 0 0 1-2 0z" />
      </g>
    </svg>
  );
}

export function PointerIcon(props: IconProps) {
  return (
    <svg
      viewBox="-1.5 -1.5 20 24"
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
      {...props}
    >
      <path d="M0 0v17l4.1-3.8 2.7 6.3 3.2-1.4-2.7-6.2h5.7z" />
    </svg>
  );
}
