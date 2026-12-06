import { computed, defineComponent, type Ref } from "vue";
import { html } from "../lib/html.ts";
import type { mutate } from "../lib/item.ts";
import type { TaskStatus } from "../lib/parser.ts";
import { parse } from "../stores/appParser.ts";

type SmartPageStore = {
  text: Readonly<Ref<string | undefined>>;
  updateOnPage: (index: number, factory: Parameters<typeof mutate>[1]) => void;
};

export function defineSmartPage(options: {
  name: string;
  useStore: () => SmartPageStore;
  icon: string;
  emptyMessage: string;
}) {
  return defineComponent({
    name: options.name,

    setup() {
      const { text, updateOnPage } = options.useStore();

      function setStatus(index: number, status: TaskStatus) {
        updateOnPage(index, (item) => {
          if (item.type !== "task") item.type = "task";
          item.status = status;
        });
      }

      const items = computed(() => text.value?.split("\n").map((line) => parse.withMemo(line)));

      return {
        emptyMessage: options.emptyMessage,
        icon: options.icon,
        items,
        setStatus,
        text,
      };
    },

    template: html`
      <article data-has-fallback>
        <div>
          <textarea-2 v-if="text" overscroll class="editor">
            <textarea spellcheck="false" :value="text" readonly></textarea>
            <div class="t2-output" custom>
              <Item
                v-for="(item, index) in items"
                :as="index === 0 ? 'heading' : undefined"
                :item="item"
                @update:status="setStatus(index, $event)"
              />
            </div>
          </textarea-2>
        </div>

        <div data-fallback-for="empty">
          <span v-html="icon" />
          <p>{{ emptyMessage }}</p>
        </div>
      </article>
    `,
  });
}
