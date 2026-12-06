export type FieldReportRow = {
  label: "REPORTED" | "COULD NOT REPRODUCE WITH" | "ROOT CAUSE" | "OUTCOME";
  body: string;
};

export type FieldReport = {
  id: string;
  title: string;
  platform: string;
  href?: string;
  rows: FieldReportRow[];
};

export const fieldReports: FieldReport[] = [
  {
    id: "timezone-booking",
    title: "Field report 01: the booking that broke across time zones",
    platform: "Memorial Houston Medical",
    href: "/projects/mhm-ehr-qa#field-report",
    rows: [
      {
        label: "REPORTED",
        body: "Appointment booking (15-minute slots, rescheduling, replacing a booked doctor) malfunctioned for a user in the US.",
      },
      {
        label: "COULD NOT REPRODUCE WITH",
        body: "A VPN alone.",
      },
      {
        label: "ROOT CAUSE",
        body: "The US (Texas) vs Bangladesh time-zone difference, which the code did not handle.",
      },
      {
        label: "OUTCOME",
        body: "Developers corrected it; I validated the fix.",
      },
    ],
  },
  {
    id: "safari-campaign",
    title: "Field report 02: the campaign Safari would not show",
    platform: "Ecoventura booking platform",
    rows: [
      {
        label: "REPORTED",
        body: "A client could not see the holiday campaign.",
      },
      {
        label: "ROOT CAUSE",
        body: "Safari cache behaviour.",
      },
      {
        label: "OUTCOME",
        body: "Added Safari cache clearing to the test cases to prevent a repeat.",
      },
    ],
  },
];
