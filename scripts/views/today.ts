import { TreePalm } from "../lib/icons.ts";
import { useTodayPage } from "../stores/todayPage.ts";
import { defineSmartPage } from "./smartPage.ts";

export default defineSmartPage({
  name: "Today",
  useStore: useTodayPage,
  icon: TreePalm,
  emptyMessage: "Well done! You finished all of today's tasks.",
});
