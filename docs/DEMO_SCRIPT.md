# Project demonstration script (about 5 minutes)

## Before the demo
- Open a terminal in the project folder. Run `node -v` (needs 14.6+).
- Have the GitHub repository page open in the browser.

## Step by step
1. **Show the structure** - `src/` has one file per structure, `src/index.js` is the single entry point.
2. **Self-checks** - `npm test` -> prints `All checks passed.`
3. **All operations** - `npm run example` (add, remove, search, access, size, clear for all three).
4. **Interactive** - `npm run interactive`, then type: `stack push 1`, `stack push 2`, `stack pop`, `queue enqueue A`, `list append x`, `list get 5` (shows the RangeError), `exit`.
5. **Reusable package in another project** - `npm run verify`. It packs the library, installs it into the separate `demo-consumer` project and runs `import { Stack, Queue, LinkedList } from 'js-data-structures-lib'`.
6. **Show the GitHub repo** - README, `docs/architecture.md`, LICENSE, `.gitignore`, and the commit history.

## Questions you should be ready to answer
| Question | Answer |
|---|---|
| Why a class per structure? | Each has its own data and responsibility; they are independent and reusable. |
| Why private `#fields`? | Encapsulation: outside code can only use public methods, so internal state cannot be corrupted. |
| Why does Queue use head/tail indices? | `Array.shift()` is O(n); with indices `dequeue` is O(1). |
| Why keep a `tail` in LinkedList? | `append` becomes O(1) instead of walking the whole list. |
| What is `index.js` for? | One stable import point; internal files can move without breaking users. |
| What does `exports` in package.json do? | Declares the only public import path, so users cannot deep-import internals. |
| Why does `get(99)` throw but `pop()` on empty returns `undefined`? | A bad index is a caller mistake and should not pass silently; an empty structure is a normal state. |
| Time complexity of `insertAt`/`find`/`get`? | O(n) - they walk the list. `prepend`, `append`, `size`, `removeAt(0)` are O(1). |
| How is it a "reusable npm package"? | `package.json` has name, version, `exports`, `files`, scripts; `npm pack` + install works in any project. |
| Why no test framework? | The assignment says not required; `tests/smoke.js` uses Node's built-in `assert`, so there are zero dependencies. |

## Complexity cheat sheet
| Structure | Operation | Time |
|---|---|---|
| Stack | push, pop, peek, size | O(1) |
| Queue | enqueue, dequeue, front, rear | O(1) |
| LinkedList | append, prepend, size, removeAt(0) | O(1) |
| LinkedList | insertAt, get, find, remove, removeAt, toArray | O(n) |
