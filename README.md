# Mite JS

> A client-side web foundation for single-page-apps

```
     /___\        ___ _
     )O.o(  |\/| o | |_   BE small
     \_^_/  |  | | | |_   be STRONG
      " "
```

Brain space is limited, time is limited, ideas are abundant, so enter: **Mite JS**

We have all been there...

*Its midnight. You need sleep. With morning comes work and it has demands, but you have an idea that you cannot shake.  You need to just get it out of your head and into some code.  You could grab one of the heavy-weight champions, but you don't have time for all the boilerplate fluff. You could also reach for AI, but that is prompt-after-prompt until the sun comes up -- no time for that.*

Build your idea NOW, no distractions, minimal **Mite** work!

[Download from dist/](dist/mite.min.js)


## Features

- **Minimalist**: ~2.2KB minified.
- **Hyperscript Syntax**: Fast, readable component building.
- **Reactive State**: Built-in global signal with a simple `.update()` API.
- **Smart Patching VDOM**: Key-aware diffing and robust Fragment support.
- **Parametric Hash Router**: Support for dynamic routes (e.g., `/user/:id`).
- **Build Variation**: From min-to-full featured your choice.

**Add More...**

Mite also includes a collection of minimal language agnostic helpers, you can include in your builds or use with any other framework or just plain Javascript

- HTTP Client
- DOM Utility
- Local Storage
- Session Storage
- Cookie Storage

See `/docs` for more information.


## Getting Started

Mite isn't on npm yet — copy a build file from [`dist/`](dist/) into your project (a CDN arrives with `v1.0.0`).

All you need in your HTML is an element to mount into:

```html
<!doctype html>
<html>
<body>
    <div id="app"></div>
    <script type="module">
        import { h, mount } from './mite.min.js';

        const App = ({state}) => h('h1', {}, `Hello ${state.name}`);
        mount('#app', App, { name: 'Mite' });
    </script>
</body>
</html>
```

You REALLY only need TWO functions

*That seriously reduces cognitive load!*


### Pick Your Flavor

Depending on your needs, there are a few variations, see below

| Build                          | Size*   | Features                                                                    |
| ------------------------------ | ------- | --------------------------------------------------------------------------- |
| [Minimal](dist/mite.min.js)    | ~2.2KB  | minimal `h`, `mount`, `signal`                                              |
| [Core](/dist/mite.core.min.js)      | ~3KB    | for SPA `h`, `route`, `signal`                                              |
| [Full](/dist/mite.full.min.js) | ~4KB    | adds [http](), [dom($)](), [local](), [session](), and [cookie]() utilities |

> \* Minified Size, `gzip` is even SMALLER!


## Usage Examples

### 1. The Classic Counter

The simplest way to see reactivity in action using `mount`.

```js
import { h, mount } from '../dist/mite.min.js';

const Counter = ({state, update}) =>  {
    return h('div', { class: 'container' }, [
        h('h2', {}, `Count: ${state.count}`),
        h('div', { class: 'grid' }, [
            h('button', { onclick: () => update({ count: state.count + 1 }) }, '+1'),
            h('button', {
                class: 'secondary',
                onclick: () => update({ count: state.count - 1 })
            }, '-1')
        ])
    ]);
}

mount('#app', Counter, { count: 0 });
```

### 2. Todo List (Keys & Forms)

This example demonstrates list rendering with `key` for performance and how to handle form inputs.

```js
import { h, mount } from '../dist/mite.min.js';

const TodoApp = ({state, update}) => {
    const addTodo = (e) => {
        e.preventDefault();
        const input = e.target.querySelector('input');
        if (!input.value) return;

        update({
            todos: [...state.todos, { id: Date.now(), text: input.value }]
        });
        input.value = '';
    };

    return h('article', [
        h('header', [h('h3', {}, 'My Tasks')]),
        h('form', { onsubmit: addTodo }, [
            h('fieldset', { class: 'grid' }, [
                h('input', { placeholder: 'What needs doing?' }),
                h('button', { type: 'submit' }, 'Add')
            ])
        ]),
        h('ul', [
            state.todos.map(todo => h('li', { key: todo.id }, todo.text))
        ])
    ]);
};

mount('#app', TodoApp, { todos: [] });
```

#### Raw HTML

Rendering raw `html` can be achieved with the property key of `html`, and the value of the html you would like to render.  Treat as UNSAFE, only VERY basic sanitation provided

```js
h("p", {html: "I'm your <strong>Huckleberry</strong>"})
```

### XHTM Tagged Templates

Prefer template-literal syntax over nested `h()` calls? You can use [xhtm](https://github.com/dy/xhtm) (`src/xhtm.js`) with Mite. Bind it to `h` and use it as a tagged template:

```js
import { h, mount } from './mite.min.js';
import htm from "https://cdn.jsdelivr.net/npm/xhtm@1.8.0/index.min.js";

const html = htm.bind(h);

const App = ({state}) => html`
    <h1>Hello ${state.name}</h1>
`;
mount('#app', App, { name: 'Mite' });
```

### 3. SPA Router (Master/Detail)

Mite shines when building multi-page interfaces. The `route` passes `params` (like `:id`) directly to your views

```js
import { h, route } from '../dist/mite.core.min.js';

// Master View
const Home = ({state}) => h('div', [
    h('h1', 'Project Dashboard'),
    h('ul', [
        state.projects.map(p => h('li', [
            h('a', { href: `#/project/${p.id}` }, `View ${p.name}`)
        ]))
    ])
]);

// Detail View
const Detail = ({state, update, params}) => {
    const project = state.projects.find(p => p.id == params.id);

    return h('article', [
        h('header', {}, h('h2', {}, project?.name || 'Not Found')),
        h('p', {}, 'Detailed project metrics would go here.'),
        h('footer', [h('a', { href: '#/' }, '← Back Home')])
    ]);
};

const routes = {
    '/': Home,
    '/project/:id': Detail,
    '404': () => h('h1', {}, '404: Lost in space')
};

const state = {
    projects: [
        { id: 1, name: 'Alpha Station' },
        { id: 2, name: 'Deep Space 9' }
    ]
};

route('#app', routes, state);
```


## Why Hyperscript

It provides the smallest foot-print, requires no build step, still quite readable.


## API Reference

| **Function**                                   | **Description**                              |
| ---------------------------------------------- | -------------------------------------------- |
| `h(tag, props, ...children)`                   | Hyperscript style UI component. Returns DOM. |
| `mount(selector, view, state = {}, opts = {})` | Mounts component to DOM. Returns a signal.   |
| `signal(initial, log = false)`                 | Creates reactive signal store                |


## Test

A special build of mite is generated, `test.build.js` that exports everything and is placed in the `tests/` directory.  This file is ignored by default.

```sh
bun run test
```

> NOTE: `bun test` *will* fail. `test.build.js` must exist first via `bun run test` or use `bun run test:build` first.


## Build

```sh
bun run build
```


## 🤖 AI Agent Skill

This repo ships an [Agent Skill](https://agentskills.io) so coding agents can build mite.js apps from documented API knowledge alone:

- **Skill**: [`SKILL.md`](.agents/skills/mite-js/SKILL.md) — full API reference, patterns & guidelines
- **Install**: copy the `mite-js` folder into your agent's skills directory (e.g., `~/.pi/agent/skills/mite-js/` or `.agents/skills/mite-js/`)


## Support

Please open [an issue](https://github.com/n2geoff/mite/issues/new) for support.


## Contributing

Anyone is welcome to contribute, however, if you decide to get involved, please take a moment to review the [guidelines](CONTRIBUTING.md), they're minimalistic;)


## LICENSE

- [MIT](LICENSE)


## Todo

- fix typed definitions
- add more `tests/`
    - maybe add `test.it` as a client-side testing utility into `src/`
- improve github pages
- add more examples


## Notes

Currently dogfooding [Mite.js](src/mite.js) against various apps, small and big and adjusting to what feels right for all scenarios. 

Official `v1.0.0` release coming soon!
