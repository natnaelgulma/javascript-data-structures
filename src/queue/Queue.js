/**
 * Queue - a First In, First Out (FIFO) data structure.
 *
 * Elements are kept in a private object keyed by increasing integers, with
 * two indices: `#head` (next element to leave) and `#tail` (next free slot).
 * Using indices instead of Array.shift() makes dequeue O(1).
 */
export class Queue {
  #items;
  #head;
  #tail;

  constructor() {
    this.#items = {};
    this.#head = 0;
    this.#tail = 0;
  }

  /** Adds an element to the end of the queue. */
  enqueue(value) {
    this.#items[this.#tail] = value;
    this.#tail++;
  }

  /** Removes and returns the first element (undefined if empty). */
  dequeue() {
    if (this.isEmpty()) return undefined;
    const value = this.#items[this.#head];
    delete this.#items[this.#head];
    this.#head++;
    return value;
  }

  /** Returns the first element without removing it (undefined if empty). */
  front() {
    return this.isEmpty() ? undefined : this.#items[this.#head];
  }

  /** Returns the last element without removing it (undefined if empty). */
  rear() {
    return this.isEmpty() ? undefined : this.#items[this.#tail - 1];
  }

  /** Returns true when the queue has no elements. */
  isEmpty() {
    return this.#tail === this.#head;
  }

  /** Returns the number of elements. */
  size() {
    return this.#tail - this.#head;
  }

  /** Removes all elements. */
  clear() {
    this.#items = {};
    this.#head = 0;
    this.#tail = 0;
  }
}
