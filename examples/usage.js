// Run with:  npm run example
// Demonstrates every operation of Stack, Queue and LinkedList.
import { Stack, Queue, LinkedList } from '../src/index.js';

// ---------------------------------------------------------------- Stack
console.log('=== Stack (LIFO) ===');
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log('size after 3 pushes:', stack.size()); // 3
console.log('peek:', stack.peek()); // 30
console.log('pop:', stack.pop()); // 30
console.log('pop:', stack.pop()); // 20
console.log('isEmpty:', stack.isEmpty()); // false
stack.clear();
console.log('after clear -> size:', stack.size(), 'isEmpty:', stack.isEmpty()); // 0 true

// ---------------------------------------------------------------- Queue
console.log('\n=== Queue (FIFO) ===');
const queue = new Queue();
queue.enqueue('A');
queue.enqueue('B');
queue.enqueue('C');
console.log('size after 3 enqueues:', queue.size()); // 3
console.log('front:', queue.front()); // A
console.log('rear:', queue.rear()); // C
console.log('dequeue:', queue.dequeue()); // A
console.log('dequeue:', queue.dequeue()); // B
console.log('isEmpty:', queue.isEmpty()); // false
queue.clear();
console.log('after clear -> size:', queue.size(), 'isEmpty:', queue.isEmpty()); // 0 true

// ----------------------------------------------------------- LinkedList
console.log('\n=== LinkedList (singly linked) ===');
const list = new LinkedList();
list.append(2);
list.append(3);
list.prepend(1);
console.log('after append/prepend:', list.toArray()); // [1, 2, 3]
list.insertAt(2, 99);
console.log('insertAt(2, 99):', list.toArray()); // [1, 2, 99, 3]
console.log('find(99) ->', list.find(99)); // 2
console.log('find(42) ->', list.find(42)); // -1
console.log('get(3) ->', list.get(3)); // 3
console.log('size:', list.size()); // 4
console.log('remove(99):', list.remove(99), list.toArray()); // true [1, 2, 3]
console.log('removeAt(0):', list.removeAt(0), list.toArray()); // 1 [2, 3]
try {
  list.get(10);
} catch (error) {
  console.log('get(10) throws:', error.name); // RangeError
}
list.clear();
console.log('after clear -> size:', list.size(), 'isEmpty:', list.isEmpty()); // 0 true
