/**
 * Stack - a Last In, First Out (LIFO) data structure.
 *
 * Internally the elements are stored in a private array. The END of the
 * array is the TOP of the stack, so push/pop are both O(1).
 */
export class Stack {
  #items;

  constructor() {
    this.#items = [];
  }

  /** Adds an element to the top of the stack. */
  push(value) {
    this.#items.push(value);
  }

  /** Removes and returns the top element (undefined if the stack is empty). */
  pop() {
    return this.#items.pop();
  }

  /** Returns the top element without removing it (undefined if empty). */
  peek() {
    return this.#items[this.#items.length - 1];
  }

  /** Returns true when the stack has no elements. */
  isEmpty() {
    return this.#items.length === 0;
  }

  /** Returns the number of elements. */
  size() {
    return this.#items.length;
  }

  /** Removes all elements. */
  clear() {
    this.#items = [];
  }
}
