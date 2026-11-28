import { defineComponent, type PropType } from "vue";
import type { RouteLocationRaw } from "vue-router";
import { html } from "../lib/html.ts";

export default defineComponent({
  name: "SidebarLink",

  props: {
    to: { type: Object as PropType<RouteLocationRaw>, required: true },
  },

  template: html`
    <RouterLink :to custom v-slot="{ isExactActive, href, navigate }">
      <a :aria-current="isExactActive" :href="href" @click="navigate">
        <slot />
      </a>
    </RouterLink>
  `,
});
