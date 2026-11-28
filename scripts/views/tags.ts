import { BookmarkX } from "../lib/icons.ts";
import { useTagsPage } from "../stores/tagsPage.ts";
import { defineSmartPage } from "./smartPage.ts";

export default defineSmartPage({
  name: "Tags",
  useStore: useTagsPage,
  icon: BookmarkX,
  emptyMessage: "Looks like you haven't tagged any items.",
});
