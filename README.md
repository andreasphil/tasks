# Tasks 🌺

**Simple, plain-text productivity**

- ✅ Manage your tasks with a simple, text-based format
- 🦦 Add sections, notes, due dates, and tags
- 🏄‍♂️ Board view for easy status tracking
- 🚀 Minimal UI and efficient, keyboard-driven UX
- 🤝 Zero tracking and no data ever leaves the browser

## Usage

🔗 <https://tasks.a13i.dev>

Here's an example:

```txt
Getting started 🔮

A line without special formatting, like this one, is a note. Notes have no special meaning. They help you structure your file and remember things.

One exception is the first line, which is the title of the page.

[ ] This is a task
[/] This task is in progress
[?] Tasks with a question mark are waiting for something
[*] Mark something important with an asterisk
[x] Once a task is done, cross it off the list with an x

# This is a section

Sections are a great way to group tasks and notes.

[ ] Tasks can have #tags
[ ] ...and due dates @2021-12-31
[ ] Add a URL anywhere to turn it into a link: https://example.com
```

You can do most things, such as creating or removing pages, converting between types of content, updating status, and making backups, through the command menu. Click `⌘ Go to anything` in the sidebar to open it, or press <kbd>⌘ K</kbd>.

## Development

Tools: [Vue](https://vuejs.org/) ∙ [Node](https://nodejs.org/) ∙ [pnpm](https://pnpm.io/) ∙ [Node's test runner](https://nodejs.org/en/learn/test-runner/introduction) ∙ [Vite](https://vite.dev/)

```sh
node --run dev          # start the dev server
node --run test         # run tests
node --run test:watch   # run tests in watch mode
node --run build        # typecheck and bundle
```

## Credits

- Open source packages listed in [package.json](./package.json)
- Icons by [Lucide](https://lucide.dev)
- Inspired by [Bullet Journal](https://bulletjournal.com), [TaskTXT](https://tasktxt.com), and [[x]it!](https://xit.jotaen.net)

Thanks 🙏
