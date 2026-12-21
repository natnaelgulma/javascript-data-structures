/**
 * Node - a single element of a singly linked list.
 * Stores a value and a reference to the next node (null at the end).
 */
export class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}
