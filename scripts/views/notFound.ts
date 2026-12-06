import { defineComponent } from "vue";
import { html } from "../lib/html.ts";
import { Ghost } from "../lib/icons.ts";

export default defineComponent({
  name: "NotFound",

  setup() {
    return {
      Ghost,
    };
  },

  template: html`
    <Layout>
      <div data-has-fallback="empty" class="margin-y-outer-spacing">
        <div />
        <div data-fallback-for="empty">
          <span v-html="Ghost" />
          <p>This URL doesn't exist.</p>
          <RouterLink :to="{ name: 'Home' }">Take me back</RouterLink>
        </div>
      </div>
    </Layout>
  `,
});
