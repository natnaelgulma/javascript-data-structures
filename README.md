# js-data-structures-lib

A small, dependency-free JavaScript library that provides three fundamental data structures: **Stack**, **Queue** and a singly **Linked List**.

## Description

This package implements each data structure as its own class (ES modules, Node.js) and exposes all of them through one entry point. It was built as a learning project on object-oriented design, modular architecture and npm packaging. No third-party libraries are used.

## Features

- `Stack` – LIFO, array-backed, O(1) push/pop/peek
- `Queue` – FIFO, O(1) enqueue/dequeue (index-based, no `Array.shift()`)
- `LinkedList` – singly linked list with a separate `Node` class, O(1) append/prepend
- Private internal state (`#fields`), so internals cannot be corrupted from outside
- Zero dependencies
- Clear errors: invalid list indexes throw a `RangeError`

## Installation

From the npm registry (if published):

```bash
npm install js-data-structures-lib
```

From GitHub:

```bash
npm install github:natnaelgulma/javascript-data-structures
```

From a local tarball (no registry needed):

```bash
npm pack                              # creates js-data-structures-lib-1.0.0.tgz
cd ../my-other-project
npm install ../javascript-data-structures/js-data-structures-lib-1.0.0.tgz
```

## Import

The package is an ES module. Your project's `package.json` needs `"type": "module"` (or use `.mjs` files):

```js
import { Stack, Queue, LinkedList } from 'js-data-structures-lib';
```

## Basic usage

```js
import { Stack, Queue, LinkedList } from 'js-data-structures-lib';

const stack = new Stack();
stack.push(1);
console.log(stack.pop()); // 1
```

### Try it yourself (from the cloned repository)

```bash
git clone https://github.com/natnaelgulma/javascript-data-structures.git
cd javascript-data-structures
```

| Command | What it does |
|---|---|
| `npm run example` | Demonstrates **every** operation of all three structures (`examples/usage.js`) |
| `npm run example:stack` | Stack demo + real uses (reverse a string, balanced brackets) |
| `npm run example:queue` | Queue demo + real use (print queue) |
| `npm run example:list` | Linked list demo, step by step, with error handling |
| `npm run interactive` | **Interactive shell** - type commands and see results live |
| `npm test` | Self-checks using only Node's built-in `assert` (no framework) |
| `npm run verify` | Packs the library, installs it into a separate project (`demo-consumer/`) and imports it |

Requires Node.js 14.6 or newer (tested on Node 22).

### Interactive shell

```bash
npm run interactive
```

```
> stack push 10
-> undefined (nothing to return)   [size = 1]
> stack peek
-> 10   [size = 1]
> list append hello
> list toArray
-> ["hello"]   [size = 1]
> list get 9
Error (RangeError): Index 9 is out of range (size: 1)
> help        (shows every command)
> demo        (runs an automatic demonstration)
> exit
```

Format: `<stack|queue|list> <method> [arguments]`. Numbers and `true`/`false` are converted automatically; use "quotes" for text with spaces.

## Stack usage

```js
const stack = new Stack();
stack.push('a');
stack.push('b');
stack.peek();    // 'b'
stack.pop();     // 'b'
stack.size();    // 1
stack.isEmpty(); // false
stack.clear();
stack.isEmpty(); // true
```

## Queue usage

```js
const queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
queue.front();   // 1
queue.rear();    // 3
queue.dequeue(); // 1
queue.size();    // 2
queue.clear();
```

## Linked List usage

```js
const list = new LinkedList();
list.append(2);
list.append(3);
list.prepend(1);        // [1, 2, 3]
list.insertAt(2, 99);   // [1, 2, 99, 3]
list.find(99);          // 2
list.get(3);            // 3
list.remove(99);        // true  -> [1, 2, 3]
list.removeAt(0);       // 1     -> [2, 3]
list.toArray();         // [2, 3]
list.clear();
```

## Available methods

### Stack

| Method | Description | Returns |
|---|---|---|
| `push(value)` | Adds an element to the top | – |
| `pop()` | Removes and returns the top element | element, or `undefined` if empty |
| `peek()` | Returns the top element without removing it | element, or `undefined` if empty |
| `isEmpty()` | Checks whether the stack is empty | boolean |
| `size()` | Number of elements | number |
| `clear()` | Removes all elements | – |

### Queue

| Method | Description | Returns |
|---|---|---|
| `enqueue(value)` | Adds an element to the end | – |
| `dequeue()` | Removes and returns the first element | element, or `undefined` if empty |
| `front()` | Returns the first element without removing it | element, or `undefined` if empty |
| `rear()` | Returns the last element without removing it | element, or `undefined` if empty |
| `isEmpty()` | Checks whether the queue is empty | boolean |
| `size()` | Number of elements | number |
| `clear()` | Removes all elements | – |

### LinkedList

Indexes are zero-based. Values are compared with `===`.

| Method | Description | Returns |
|---|---|---|
| `append(value)` | Adds an element to the end | – |
| `prepend(value)` | Adds an element to the beginning | – |
| `insertAt(index, value)` | Inserts at `index` (0 to size) | – (throws `RangeError` if out of range) |
| `remove(value)` | Removes the first matching element | `true` if removed, else `false` |
| `removeAt(index)` | Removes the element at `index` | the removed value (throws `RangeError`) |
| `find(value)` | Searches for an element | index of first match, or `-1` |
| `get(index)` | Returns the element at `index` | element (throws `RangeError`) |
| `size()` | Number of nodes | number |
| `isEmpty()` | Checks whether the list is empty | boolean |
| `clear()` | Removes all nodes | – |
| `toArray()` | Elements as a JavaScript array | array |

The `Node` class (`value`, `next`) is used internally and is not part of the public API.

## Use the package in another project

```bash
# inside the library folder
npm pack                       # creates js-data-structures-lib-1.0.0.tgz

# inside ANY other Node.js project
npm init -y && npm pkg set type=module
npm install /path/to/js-data-structures-lib-1.0.0.tgz
```

```js
// index.js of the other project
import { Stack, Queue, LinkedList } from 'js-data-structures-lib';
```

`npm run verify` performs exactly these steps automatically using the `demo-consumer/` project.

## Error handling

- Reading from an empty Stack/Queue (`pop`, `peek`, `dequeue`, `front`, `rear`) returns `undefined`.
- `LinkedList` methods that take an index (`insertAt`, `get`, `removeAt`) throw a `RangeError` for a non-integer or out-of-range index.
- `remove(value)` returns `false` and `find(value)` returns `-1` when the value is absent.

## Project structure

```
javascript-data-structures/
├── src/                 library source (stack/, queue/, linked-list/, index.js)
├── examples/            runnable demos + interactive shell
├── tests/               dependency-free self-checks
├── demo-consumer/       separate project used to prove the package is reusable
├── scripts/             verify-package.js, setup-git.sh
├── docs/                architecture.md, DEMO_SCRIPT.md, GIT_AND_SUBMISSION.md
├── package.json  README.md  LICENSE  .gitignore
```

See [docs/architecture.md](docs/architecture.md) for a full explanation.

## License

[MIT](LICENSE)
