import { CommandBar } from "@andreasphil/command-bar";
import { Textarea2 } from "@andreasphil/textarea2";
import "temporal-polyfill/global";
import { createApp, defineComponent } from "vue";
import "../style/style.css";
import BaseDialog from "./components/dialog.ts";
import DownloadDialog from "./components/downloadDialog.ts";
import DueDateDialog from "./components/dueDateDialog.ts";
import Item from "./components/item.ts";
import ItemCard from "./components/itemCard.ts";
import Layout from "./components/layout.ts";
import SidebarLink from "./components/sidebarLink.ts";
import { html } from "./lib/html.ts";
import { router } from "./router.ts";
import "./stores/settings.ts";

const App = defineComponent({
  name: "App",

  template: html`
    <command-bar></command-bar>
    <RouterView />
  `,
});

CommandBar.define();
Textarea2.define();

const app = createApp(App);
app.use(router);

app.component("BaseDialog", BaseDialog);
app.component("DownloadDialog", DownloadDialog);
app.component("DueDateDialog", DueDateDialog);
app.component("Item", Item);
app.component("ItemCard", ItemCard);
app.component("Layout", Layout);
app.component("SidebarLink", SidebarLink);

app.mount("#app");

app.config.compilerOptions.isCustomElement = (tag) => {
  return ["textarea-2", "command-bar"].includes(tag);
};
