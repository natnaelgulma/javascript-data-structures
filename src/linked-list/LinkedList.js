import { Node } from './Node.js';

/**
 * LinkedList - a singly linked list.
 *
 * Keeps a reference to the first node (`#head`), the last node (`#tail`,
 * so append is O(1)) and a counter (`#length`, so size is O(1)).
 * Indexes are zero-based.
 */
export class LinkedList {
  #head;
  #tail;
  #length;

  constructor() {
    this.#head = null;
    this.#tail = null;
    this.#length = 0;
  }

  /** Adds an element to the end. */
  append(value) {
    const node = new Node(value);
    if (this.#tail === null) {
      this.#head = node;
    } else {
      this.#tail.next = node;
    }
    this.#tail = node;
    this.#length++;
  }

  /** Adds an element to the beginning. */
  prepend(value) {
    const node = new Node(value, this.#head);
    this.#head = node;
    if (this.#tail === null) this.#tail = node;
    this.#length++;
  }

  /**
   * Inserts an element at `index` (0..size). Existing elements from that
   * position onward are shifted one place toward the end.
   * @throws {RangeError} if the index is outside 0..size
   */
  insertAt(index, value) {
    this.#assertIndex(index, this.#length);
    if (index === 0) return this.prepend(value);
    if (index === this.#length) return this.append(value);

    const previous = this.#nodeAt(index - 1);
    previous.next = new Node(value, previous.next);
    this.#length++;
  }

  /**
   * Removes the first element equal (===) to `value`.
   * @returns {boolean} true if an element was removed, false otherwise
   */
  remove(value) {
    const index = this.find(value);
    if (index === -1) return false;
    this.removeAt(index);
    return true;
  }

  /**
   * Removes and returns the element at `index`.
   * @throws {RangeError} if the index is outside 0..size-1
   */
  removeAt(index) {
    this.#assertIndex(index, this.#length - 1);

    let removed;
    if (index === 0) {
      removed = this.#head;
      this.#head = removed.next;
      if (this.#head === null) this.#tail = null;
    } else {
      const previous = this.#nodeAt(index - 1);
      removed = previous.next;
      previous.next = removed.next;
      if (removed === this.#tail) this.#tail = previous;
    }
    this.#length--;
    return removed.value;
  }

  /**
   * Searches for `value` (using ===).
   * @returns {number} the index of the first match, or -1 if not found
   */
  find(value) {
    let current = this.#head;
    let index = 0;
    while (current !== null) {
      if (current.value === value) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  /**
   * Returns the element at `index`.
   * @throws {RangeError} if the index is outside 0..size-1
   */
  get(index) {
    this.#assertIndex(index, this.#length - 1);
    return this.#nodeAt(index).value;
  }

  /** Returns the number of nodes. */
  size() {
    return this.#length;
  }

  /** Returns true when the list has no nodes. */
  isEmpty() {
    return this.#length === 0;
  }

  /** Removes all nodes. */
  clear() {
    this.#head = null;
    this.#tail = null;
    this.#length = 0;
  }

  /** Returns the elements as a plain JavaScript array. */
  toArray() {
    const result = [];
    let current = this.#head;
    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }

  // ---- private helpers (shared by several methods to avoid duplication) ----

  /** Walks the list and returns the node at a position known to be valid. */
  #nodeAt(index) {
    let current = this.#head;
    for (let i = 0; i < index; i++) current = current.next;
    return current;
  }

  /** Throws a RangeError unless 0 <= index <= max and index is an integer. */
  #assertIndex(index, max) {
    if (!Number.isInteger(index) || index < 0 || index > max) {
      throw new RangeError(`Index ${index} is out of range (size: ${this.#length})`);
    }
  }
}
