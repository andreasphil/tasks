import { defineComponent, onMounted, useModel, useTemplateRef, watch } from "vue";
import { html } from "../lib/html.ts";

export default defineComponent({
  name: "BaseDialog",

  props: {
    title: { type: String, default: undefined },
    modelValue: { type: Boolean, default: false },
  },

  emits: ["update:modelValue"],

  setup(props) {
    const dialogEl = useTemplateRef<HTMLDialogElement | null>("dialogEl");

    const visible = useModel(props, "modelValue");

    watch(visible, (is, was) => {
      if (is === was) return;
      else if (is) dialogEl.value?.showModal();
      else dialogEl.value?.close();
    });

    onMounted(() => {
      if (visible.value) dialogEl.value?.showModal();
    });

    function hide() {
      visible.value = false;
    }

    return { dialogEl, hide };
  },

  template: html`
    <dialog @close="hide()" @keydown.esc.stop.prevent="hide()" ref="dialogEl">
      <header v-if="title">
        <strong>{{ title }}</strong>
      </header>

      <div class="trim">
        <slot />
      </div>

      <footer>
        <slot name="footer">
          <button @click="hide()">Close</button>
        </slot>
      </footer>
    </dialog>
  `,
});
