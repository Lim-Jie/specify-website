export const buttonLabel = "Send reminder to all";

export const section = {
  title: "Unpaid, last 30 days",
  since: "Due since 2nd Dec 2026",
  count: "5 members",
};

const sectionText = `text "${section.title} ${section.since} · ${section.count}"`;

export const change = {
  title: `Add "${buttonLabel}" for unpaid members`,
  before: {
    text: "The Unpaid, last 30 days section lists five members with no way to remind them.",
    values: [{ name: `${sectionText}: Gap`, value: "8px 12px" }],
  },
  after: {
    text: 'On the Front desk page, add a "Send reminder to all" button in the header of the "Unpaid, last 30 days" section, on the right across from the heading. Pressing it should send a payment reminder to every member currently listed as unpaid in that table, including their due amount. The team should choose the channel (for example SMS, WhatsApp or email) based on the contact details available.',
    values: [
      { name: `${sectionText}: Gap`, value: "16px" },
      {
        name: "Added",
        value: `button "${buttonLabel}". After ${sectionText}`,
      },
    ],
  },
};

/** The product shortens the label of its outline, so the end is never seen. */
export const outlineLabel = `text "${section.title} ${section.since}`;
