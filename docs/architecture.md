# Architecture

## 1. Overall architecture

The library is a set of small, independent ES modules—one per data structure—re-exported through a single entry point. Each class owns its data, has no dependency on the other structures (except `LinkedList` using its own `Node`), and the package has no runtime dependencies.

```
consumer code
     │  import { Stack, Queue, LinkedList } from 'js-data-structures-lib'
     ▼
 package.json ("exports" / "main")  ──►  src/index.js
                                            │  re-exports
                      ┌─────────────────────┼─────────────────────┐
                      ▼                     ▼                     ▼
              stack/Stack.js        queue/Queue.js     linked-list/LinkedList.js
                                                                  │ uses
                                                                  ▼
                                                      linked-list/Node.js
```

## 2. Responsibility of each directory and file

| Path | Responsibility |
|---|---|
| `src/stack/Stack.js` | `Stack` class (LIFO) |
| `src/queue/Queue.js` | `Queue` class (FIFO) |
| `src/linked-list/Node.js` | `Node` class: one element (`value`, `next`) |
| `src/linked-list/LinkedList.js` | `LinkedList` class: manages nodes |
| `src/index.js` | Central entry point; the public API |
| `examples/usage.js` | Runnable demo of every operation (`npm run example`) |
| `examples/stack-example.js`, `queue-example.js`, `linked-list-example.js` | One focused demo per structure, with real-world uses |
| `examples/interactive.js` | Interactive command shell (`npm run interactive`) |
| `tests/smoke.js` | Self-checks with Node's built-in `assert` (`npm test`) |
| `demo-consumer/` | A separate Node.js project that imports the package by name |
| `scripts/verify-package.js` | Packs the library, installs it into `demo-consumer`, runs it (`npm run verify`) |
| `scripts/setup-git.sh` | Creates a step-by-step Git commit history |
| `docs/DEMO_SCRIPT.md` | Step-by-step guide for the live demonstration and likely questions |
| `docs/GIT_AND_SUBMISSION.md` | Git, GitHub and submission instructions |
| `docs/architecture.md` | This document |
| `package.json` | Package name, version, entry point, scripts, publish whitelist (`files`) |
| `README.md` | User-facing documentation |
| `LICENSE` | MIT license |
| `.gitignore` | Keeps `node_modules/`, tarballs, editor files out of Git |

`tests/smoke.js` is an addition to the suggested structure. A framework is not required, but a dependency-free script lets us verify correctness and run it as the `prepublishOnly` guard.

## 3. How the data structures are implemented

### Stack
A private array `#items`. The end of the array is the top, so `push` → `Array.push`, `pop` → `Array.pop`, `peek` → last element. All operations are O(1).

### Queue
A private object `#items` plus two indices, `#head` (next element to leave) and `#tail` (next free slot). `enqueue` writes at `#tail` and increments it; `dequeue` reads at `#head`, deletes it and increments `#head`. `size = tail - head`. This keeps `dequeue` at O(1), unlike `Array.shift()` which is O(n).

### LinkedList
Singly linked nodes. The list stores `#head`, `#tail` and `#length`:
- `#tail` makes `append` O(1) (no walk to the end).
- `#length` makes `size` / `isEmpty` O(1).
- `prepend`, `removeAt(0)` are O(1); `insertAt`, `removeAt`, `get`, `find`, `remove` are O(n) because they walk the list.

Edge cases handled explicitly: inserting/removing at the head, inserting at the end, removing the tail (the `#tail` pointer is moved back), removing the last remaining node (both `#head` and `#tail` become `null`).

## 4. Purpose of `src/index.js`

It is the single, stable import point. Consumers never depend on the internal folder layout, so files can be moved or refactored without breaking users. It contains only `export { … } from …` lines—no logic.

## 5. How the package exposes its public interface

- `"type": "module"` makes `.js` files ES modules.
- `"exports": { ".": "./src/index.js" }` defines the only importable path, which prevents consumers from deep-importing internals.
- `"main"` provides the same entry for older tooling.
- `"files"` limits what is published/packed (`src`, `examples`, `docs`, README, LICENSE).

Result: `import { Stack, Queue, LinkedList } from 'js-data-structures-lib'`.

## 6. Important design decisions

1. **One class per file** – single responsibility, easy navigation, no shared state.
2. **Private fields (`#`)** – encapsulation: callers can only use the public methods, so invariants (e.g. `#length` matching the real node count) can't be broken.
3. **Queue uses indices, not `shift()`** – constant-time dequeue.
4. **Linked list keeps a tail pointer and length** – O(1) append and size.
5. **Private helpers (`#nodeAt`, `#assertIndex`)** – remove duplicated traversal and validation code across `get`, `insertAt`, `removeAt`.
6. **`insertAt` reuses `prepend`/`append`** for the boundary cases rather than re-implementing them.
7. **Error policy** – empty-structure reads (`pop`, `dequeue`, `peek`, `front`, `rear`) return `undefined`; invalid *indexes* on the list throw `RangeError`, because an index is a caller mistake that should not pass silently.
8. **`find` returns an index (`-1` if absent)** and `remove` returns a boolean, so callers can tell whether anything happened. Values are compared with `===`.
9. **ES modules + zero dependencies** – modern standard, nothing extra to install or audit.
