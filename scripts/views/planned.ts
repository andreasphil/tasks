import { Calendar } from "../lib/icons.ts";
import { usePlannedPage } from "../stores/plannedPage.ts";
import { defineSmartPage } from "./smartPage.ts";

export default defineSmartPage({
  name: "Planned",
  useStore: usePlannedPage,
  icon: Calendar,
  emptyMessage: "No upcoming tasks. Add a due date to a task to see it here.",
});
