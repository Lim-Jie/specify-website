import type { ComponentType } from "react";
import {
  CalendarIcon,
  MemberCardIcon,
  PeopleIcon,
  ReceiptIcon,
  TicketIcon,
  type IconProps,
} from "../icons";

type Shortcut = {
  title: string;
  text: string;
  Icon: ComponentType<IconProps>;
};

export const shortcuts: Shortcut[] = [
  {
    title: "Attendance",
    text: "Check-ins and keyfob lookup",
    Icon: CalendarIcon,
  },
  {
    title: "Customers",
    text: "Find, add and open customers",
    Icon: PeopleIcon,
  },
  {
    title: "Memberships",
    text: "Every membership and its status",
    Icon: MemberCardIcon,
  },
  {
    title: "Invoices",
    text: "Bills and what is still owed",
    Icon: ReceiptIcon,
  },
  {
    title: "Trial passes",
    text: "Every trial pass, used or unused",
    Icon: TicketIcon,
  },
];

type UnpaidMember = {
  name: string;
  code: string;
  due: string;
  month: string;
  overdue: string;
  dueToday?: boolean;
  status: string;
  phone: string;
};

// Invented people and numbers.
export const unpaidMembers: UnpaidMember[] = [
  {
    name: "Hafiz Ismail",
    code: "C-000003",
    due: "RM 129",
    month: "Dec 2026",
    overdue: "24 days",
    status: "Active",
    phone: "+60 10-000 0101",
  },
  {
    name: "Priya Subramaniam",
    code: "C-000004",
    due: "RM 200",
    month: "Dec 2026",
    overdue: "18 days",
    status: "Active",
    phone: "+60 10-000 0108",
  },
  {
    name: "Chong Kah Seng",
    code: "C-000006",
    due: "RM 129",
    month: "Dec 2026",
    overdue: "13 days",
    status: "Active",
    phone: "+60 10-000 0106",
  },
  {
    name: "Nurul Ain Zulkifli",
    code: "C-000007",
    due: "RM 65",
    month: "Dec 2026",
    overdue: "5 days",
    status: "Active",
    phone: "+60 10-000 0104",
  },
  {
    name: "Arjun Pillai",
    code: "C-000009",
    due: "RM 129",
    month: "Jan 2027",
    overdue: "Due today",
    dueToday: true,
    status: "Active",
    phone: "+60 10-000 0102",
  },
];

export const registrations = {
  title: "New registrations",
  period: "Last 30 days, 3rd Dec to 1st Jan",
  count: 83,
  unit: "new members",
  axisTop: 40,
};
