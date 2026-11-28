const weekday = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
});

const relativeTIme = new Intl.RelativeTimeFormat("en-US", {
  style: "long",
  numeric: "auto",
});

export function getDateHint(date: Temporal.PlainDate | string): string {
  date = date instanceof Temporal.PlainDate ? date : Temporal.PlainDate.from(date);

  const diff = date.since(Temporal.Now.plainDateISO());

  return `${weekday.format(date)} (${relativeTIme.format(diff.days, "day")})`;
}

export type RelativeDate = "today" | "tomorrow" | "next-week" | "end-of-week";

export function resolveRelativeDate(date: RelativeDate): Temporal.PlainDate {
  const today = Temporal.Now.plainDateISO();

  switch (date) {
    case "today":
      return today;
    case "tomorrow":
      return today.add({ days: 1 });
    case "next-week":
      return today.add({ weeks: 1 }).subtract({ days: today.dayOfWeek - 1 });
    case "end-of-week":
      return today.add({ days: 5 - today.dayOfWeek });
  }
}
