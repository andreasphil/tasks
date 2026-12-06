import { defineComponent } from "vue";
import { html } from "../lib/html.ts";
import { Sticker } from "../lib/icons.ts";

export default defineComponent({
  setup() {
    return {
      Sticker,
    };
  },

  template: html`
    <article data-has-fallback="empty">
      <div />
      <div data-fallback-for="empty">
        <span v-html="Sticker" />
        <p>Welcome!</p>
      </div>
    </article>
  `,
});
